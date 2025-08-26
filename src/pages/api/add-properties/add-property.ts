import { NextApiRequest, NextApiResponse } from "next";
import { verify } from "jsonwebtoken";
import { query } from "../../../lib/dbs";
import multer from "multer";
import path from "path";
import { promises as fs } from "fs";
import { v4 as uuidv4 } from "uuid";
import { notifyAdmin } from "@/components/NotifyAdmin";
import { notifyUsers } from "@/components/NotifyUsers";

export const config = {
  api: {
    bodyParser: false,
  },
};

const storage = multer.memoryStorage();
const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/gif",
      "image/heic",
      "image/heif",
    ];
    if (allowedTypes.includes(file.mimetype)) cb(null, true);
    else cb(new Error("Invalid file type") as any, false);
  },
});

const uploadMiddleware = upload.array("images", 10);

const runMiddleware = (req: NextApiRequest, res: NextApiResponse, fn: any) =>
  new Promise((resolve, reject) => {
    fn(req, res, (result: any) => {
      if (result instanceof Error) return reject(result);
      resolve(result);
    });
  });

interface NextApiRequestWithFiles extends NextApiRequest {
  files: Express.Multer.File[];
}

const convertToSqMeters = (value: number, unit: string) => {
  const conversions: Record<string, number> = {
    Ropani: 508.72,
    Anna: 31.8,
    Bigha: 6772.63,
    Kattha: 338.63,
    "Sq. Ft.": 0.092903,
    "Sq. Meter": 1,
  };
  return value * (conversions[unit] || 1);
};

async function generateUniqueSlug(title: string) {
  let baseSlug = title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .slice(0, 50);

  let uniqueSlug = baseSlug;
  let count = 1;

  while (true) {
    const existingSlug = await query(
      `SELECT slug FROM properties WHERE slug = $1`,
      [uniqueSlug]
    );
    if (existingSlug.rowCount === 0) return uniqueSlug;
    uniqueSlug = `${baseSlug}-${count}`;
    count++;
  }
}

export default async function handler(
  req: NextApiRequestWithFiles,
  res: NextApiResponse
) {
  if (req.method !== "POST")
    return res
      .status(405)
      .json({ error: `Method '${req.method}' Not Allowed` });

  try {
    await runMiddleware(req, res, uploadMiddleware);

    const {
      title,
      description,
      propertyType,
      transactionType,
      address,
      price,
      videoLink,
      category,
      latitude,
      longitude,
      propertyArea,
      areaUnit,
      status: incomingStatus,
      guest_session_token, // 👈 allow guest submissions
    } = req.body;

    if (!title || !address || !price || !category || !latitude || !longitude) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    let userId: number | null = null;
    let status = "draft"; // default status
    let sessionToken: string | null = null;

    // 🔑 Handle JWT auth
    const token = req.headers.authorization?.split(" ")[1];
    if (token) {
      try {
        const decoded = verify(token, process.env.JWT_SECRET!) as {
          userId: number;
        };
        userId = decoded.userId;
        status = "active"; // logged-in users go active
      } catch {
        console.warn("Invalid token, fallback to guest mode");
      }
    }

    // 🔑 Handle guest session
    if (!userId) {
      if (guest_session_token) {
        // validate guest session exists in DB
        const guest = await query(
          `SELECT * FROM guest_sessions WHERE session_token = $1`,
          [guest_session_token]
        );
        if (guest.rowCount === 0) {
          return res.status(403).json({ error: "Invalid guest session" });
        }
        sessionToken = guest_session_token;
        status = incomingStatus === "draft" ? "draft" : "pending";
      } else {
        // brand new guest
        sessionToken = uuidv4();
        status = "draft";
      }
    }

    const slug = await generateUniqueSlug(title);

    // 📸 Handle images (async write)
    const files = req.files;
    const imageUrls: string[] = [];
    if (files && files.length > 0) {
      const imagesDir = "/var/www/ktmguide/images/properties";
      try {
        await fs.mkdir(imagesDir, { recursive: true });
      } catch {}

      for (const file of files) {
        const ext = path.extname(file.originalname) || ".jpg";
        const filename = `${uuidv4()}${ext}`;
        const filepath = path.join(imagesDir, filename);
       await fs.writeFile(filepath, file.buffer as unknown as Uint8Array);

        imageUrls.push(`https://images.ktmguide.com.np/properties/${filename}`);
      }
    }

    const areaInSqM = convertToSqMeters(
      Number(propertyArea),
      areaUnit || "Sq. Meter"
    );

    const result = await query(
      `INSERT INTO properties 
      (title, description, property_type, transaction_type, location, price, video_link, category, images, user_id, slug, latitude, longitude, area, status, session_token, created_at, updated_at)
      VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9::jsonb,$10,$11,$12,$13,$14,$15,$16,NOW(),NOW()) RETURNING *`,
      [
        title,
        description,
        propertyType,
        transactionType,
        address,
        Number(price),
        videoLink,
        category,
        JSON.stringify(imageUrls),
        userId,
        slug,
        parseFloat(latitude),
        parseFloat(longitude),
        areaInSqM,
        status,
        sessionToken,
      ]
    );

    const newProperty = result.rows[0];

    // Only notify admins + users if property is active
    if (status === "active") {
      await notifyAdmin(
        "🏡 New Property Added",
        `
        A new property has just been added.

        Title: ${title}
        Category: ${category}
        Location: ${address}
        Price: ${price}
        Property ID: ${newProperty.id}
        `
      );

      await notifyUsers(
        "New Property Listed 🏠",
        `${title} in ${address} is now available for ${price}.`,
        `https://omegarealhomes.com/properties/${newProperty.slug}`,
        imageUrls[0]
      );
    }

    res
      .status(201)
      .json({ success: true, property: newProperty, status, sessionToken });
  } catch (error) {
    console.error("Error adding property:", error);
    res.status(500).json({ error: "Error adding property" });
  }
}
