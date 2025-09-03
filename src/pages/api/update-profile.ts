import type { NextApiRequest, NextApiResponse } from "next";
import { verifyToken } from "../../utils/jwt";
import { query } from "../../lib/dbs";
import bcrypt from "bcrypt";
import multer from "multer";
import path from "path";
import fs from "fs/promises";
import { v4 as uuidv4 } from "uuid";

// ---------- Multer ----------
const storage = multer.memoryStorage();
const upload = multer({
  storage,
  limits: { fieldSize: 25 * 1024 * 1024 }, // 25MB
});
const uploadMiddleware = upload.fields([
  { name: "profilePicture", maxCount: 1 },
  { name: "coverImage", maxCount: 1 },
]);

interface NextApiRequestWithFiles extends NextApiRequest {
  files?: {
    profilePicture?: Express.Multer.File[];
    coverImage?: Express.Multer.File[];
  };
}

export const config = { api: { bodyParser: false } };

// ---------- Helpers ----------
const runMiddleware = (req: NextApiRequest, res: NextApiResponse, fn: any) =>
  new Promise((resolve, reject) => {
    fn(req as any, res as any, (result: any) => {
      if (result instanceof Error) return reject(result);
      return resolve(result);
    });
  });

function validateName(name: string) {
  return /^[a-zA-Z\s]{2,50}$/.test(name);
}
function validateEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}
function validatePhone(phone: string) {
  return /^\d{10}$/.test(phone);
}
function validateProfession(profession: string) {
  return profession.length <= 50;
}
function validateBio(bio: string) {
  return bio.length <= 500;
}
function validatePassword(password: string) {
  return password.length >= 6;
}
function validateURL(url: string) {
  try {
    const u = new URL(url);
    return ["http:", "https:"].includes(u.protocol);
  } catch {
    return false;
  }
}

const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];

async function saveImageAndGetUrl(file: Express.Multer.File) {
  if (!ALLOWED_IMAGE_TYPES.includes(file.mimetype)) {
    throw new Error("Invalid file type. Only JPG, PNG, and WebP allowed");
  }
  const fileExtension = path.extname(file.originalname).toLowerCase() || ".jpg";
  const fileName = `${uuidv4()}${fileExtension}`;
  const filePath = path.join("/var/www/ktmguide/images", fileName);
  await fs.writeFile(filePath, new Uint8Array(file.buffer));
  const imageUrl = `https://images.ktmguide.com.np/${fileName}`;
  return imageUrl;
}

// ---------- Handler ----------
export default async function handler(
  req: NextApiRequestWithFiles,
  res: NextApiResponse
) {
  if (req.method !== "PUT") {
    return res.status(405).json({ error: "Only PUT method is allowed" });
  }

  // Auth
  const authHeader = req.headers.authorization;
  if (!authHeader)
    return res.status(401).json({ error: "Authorization header missing" });
  const token = authHeader.split(" ")[1];
  if (!token) return res.status(401).json({ error: "Authentication token missing" });

  const decoded = verifyToken(token);
  if (!decoded || typeof decoded === "string")
    return res.status(401).json({ error: "Invalid or expired token" });

  const userId = (decoded as any).userId;

  try {
    // parse multipart
    await runMiddleware(req, res, uploadMiddleware);

    const {
      email,
      name,
      currentPassword,
      newPassword,
      phone,
      profession,
      bio,
      youtube_url,
      province,
      district,
      municipality,
      ward_number,
    } = req.body as Record<string, string | undefined>;

    // ---------- Validation ----------
    if (name && !validateName(name))
      return res.status(400).json({ error: "Name must be 2-50 letters and spaces only" });
    if (email && !validateEmail(email))
      return res.status(400).json({ error: "Invalid email format" });
    if (phone && !validatePhone(phone))
      return res.status(400).json({ error: "Phone must be exactly 10 digits" });
    if (profession && !validateProfession(profession))
      return res.status(400).json({ error: "Profession must be less than 50 characters" });
    if (bio && !validateBio(bio))
      return res.status(400).json({ error: "Bio must be less than 500 characters" });
    if (youtube_url && !validateURL(youtube_url))
      return res.status(400).json({ error: "Invalid YouTube URL" });
    if (newPassword && !validatePassword(newPassword))
      return res.status(400).json({ error: "New password must be at least 6 characters" });

    if (province && province.length > 100)
      return res.status(400).json({ error: "Province too long" });
    if (district && district.length > 100)
      return res.status(400).json({ error: "District too long" });
    if (municipality && municipality.length > 100)
      return res.status(400).json({ error: "Municipality too long" });
    if (ward_number && isNaN(Number(ward_number)))
      return res.status(400).json({ error: "Ward number must be a number" });

    const fieldsToUpdate: string[] = [];
    const queryParams: (string | number)[] = [];

    // email uniqueness
    if (email) {
      const emailCheck = await query(
        "SELECT id FROM users WHERE email = $1 AND id != $2",
        [email, userId]
      );
      if (emailCheck.rows.length > 0)
        return res.status(400).json({ error: "Email already in use by another account" });
      fieldsToUpdate.push(`email = $${fieldsToUpdate.length + 1}`);
      queryParams.push(email);
    }

    // phone uniqueness
    if (phone) {
      const phoneCheck = await query(
        "SELECT id FROM users WHERE phone = $1 AND id != $2",
        [phone, userId]
      );
      if (phoneCheck.rows.length > 0)
        return res.status(400).json({ error: "Phone number already in use by another account" });
      fieldsToUpdate.push(`phone = $${fieldsToUpdate.length + 1}`);
      queryParams.push(phone);
    }

    if (name) {
      fieldsToUpdate.push(`name = $${fieldsToUpdate.length + 1}`);
      queryParams.push(name);
    }
    if (profession) {
      fieldsToUpdate.push(`profession = $${fieldsToUpdate.length + 1}`);
      queryParams.push(profession);
    }
    if (bio) {
      fieldsToUpdate.push(`bio = $${fieldsToUpdate.length + 1}`);
      queryParams.push(bio);
    }
    if (youtube_url) {
      fieldsToUpdate.push(`youtube_url = $${fieldsToUpdate.length + 1}`);
      queryParams.push(youtube_url);
    }
    if (province) {
      fieldsToUpdate.push(`province = $${fieldsToUpdate.length + 1}`);
      queryParams.push(province);
    }
    if (district) {
      fieldsToUpdate.push(`district = $${fieldsToUpdate.length + 1}`);
      queryParams.push(district);
    }
    if (municipality) {
      fieldsToUpdate.push(`municipality = $${fieldsToUpdate.length + 1}`);
      queryParams.push(municipality);
    }
    if (ward_number) {
      fieldsToUpdate.push(`ward_number = $${fieldsToUpdate.length + 1}`);
      queryParams.push(Number(ward_number));
    }

    // password change
    if (newPassword) {
      if (!currentPassword)
        return res.status(400).json({ error: "Current password is required to change password" });

      const result = await query("SELECT password FROM users WHERE id = $1", [userId]);
      const dbUser = result.rows[0];
      if (!dbUser || !(await bcrypt.compare(currentPassword, dbUser.password)))
        return res.status(401).json({ error: "Current password is incorrect" });

      const hashed = await bcrypt.hash(newPassword, 10);
      fieldsToUpdate.push(`password = $${fieldsToUpdate.length + 1}`);
      queryParams.push(hashed);
    }

    // images
    const files = req.files || {};
    const pFile = files.profilePicture?.[0];
    const cFile = files.coverImage?.[0];

    if (pFile) {
      const url = await saveImageAndGetUrl(pFile);
      fieldsToUpdate.push(`profile_image_url = $${fieldsToUpdate.length + 1}`);
      queryParams.push(url);
    }
    if (cFile) {
      const url = await saveImageAndGetUrl(cFile);
      fieldsToUpdate.push(`cover_image_url = $${fieldsToUpdate.length + 1}`);
      queryParams.push(url);
    }

    if (fieldsToUpdate.length === 0)
      return res.status(400).json({ error: "No valid fields provided for update" });

    // build & run update
    queryParams.push(userId);
    const updateQuery = `
      UPDATE users
      SET ${fieldsToUpdate.join(", ")}
      WHERE id = $${queryParams.length}
      RETURNING id, email, name, phone, profession, bio, profile_image_url, cover_image_url,
                youtube_url, province, district, municipality, ward_number
    `;
    const updated = await query(updateQuery, queryParams);

    return res.status(200).json({
      message: "Profile updated successfully",
      user: updated.rows[0],
    });
  } catch (error: any) {
    console.error("Error updating profile:", error);
    const msg = error?.message || "Internal server error";
    if (msg.includes("Invalid file type"))
      return res.status(400).json({ error: msg });
    return res.status(500).json({ error: msg });
  }
}
