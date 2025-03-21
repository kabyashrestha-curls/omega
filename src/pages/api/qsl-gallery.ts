import { NextApiRequest, NextApiResponse } from "next";
import { query } from "../../lib/dbs"; // Ensure this connects to PostgreSQL
import multer from "multer";
import path from "path";
import fs from "fs";
import { v4 as uuidv4 } from "uuid";

export const config = {
  api: {
    bodyParser: false,
  },
};

const storage = multer.memoryStorage();
const upload = multer({
  storage,
  limits: { fileSize: 50 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const allowedTypes = ["image/jpeg", "image/png"];
    if (allowedTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error("Invalid file type") as any, false);
    }
  },
});

const uploadMiddleware = upload.single("image");

const runMiddleware = (req: NextApiRequest, res: NextApiResponse, fn: any) => {
  return new Promise((resolve, reject) => {
    fn(req, res, (result: any) => {
      if (result instanceof Error) {
        return reject(result);
      }
      return resolve(result);
    });
  });
};

interface NextApiRequestWithFile extends NextApiRequest {
  file?: Express.Multer.File;
}

export default async function handler(
  req: NextApiRequestWithFile,
  res: NextApiResponse
) {
  if (req.method === "POST") {
    try {
      await runMiddleware(req, res, uploadMiddleware);

      const { callsign } = req.body;
      if (!callsign) {
        return res.status(400).json({ error: "Callsign is required" });
      }

      const file = req.file;
      if (!file) {
        return res.status(400).json({ error: "No file uploaded" });
      }

      const imagesDir = "/var/www/ktmguide/images";
      if (!fs.existsSync(imagesDir)) {
        fs.mkdirSync(imagesDir, { recursive: true });
      }

      const fileName = `${uuidv4()}${path.extname(file.originalname)}`;
      const filePath = path.join(imagesDir, fileName);
      fs.writeFileSync(filePath, new Uint8Array(file.buffer));

      const imageUrl = `https://images.ktmguide.com.np/${fileName}`;

      // Insert into database
      const result = await query(
        `INSERT INTO qsl_cards (callsign, image_url) VALUES ($1, $2) RETURNING *`,
        [callsign, imageUrl]
      );

      return res.status(201).json({ success: true, qsl_card: result.rows[0] });
    } catch (error) {
      console.error("Error uploading QSL card:", error);
      return res.status(500).json({ error: "Internal Server Error" });
    }
  }

  if (req.method === "GET") {
    try {
      const result = await query(`SELECT * FROM qsl_cards ORDER BY uploaded_at DESC`);
      return res.status(200).json(result.rows);
    } catch (error) {
      console.error("Error fetching QSL cards:", error);
      return res.status(500).json({ error: "Internal Server Error" });
    }
  }

  if (req.method === "DELETE") {
    const { id } = req.query;
    if (!id) {
      return res.status(400).json({ error: "ID is required" });
    }

    try {
      // Fetch the image URL before deleting the record
      const qslResult = await query("SELECT image_url FROM qsl_cards WHERE id = $1", [id]);

      if (qslResult.rowCount === 0) {
        return res.status(404).json({ error: "QSL card not found" });
      }

      const imageUrl = qslResult.rows[0].image_url;
      const imageFileName = path.basename(imageUrl);
      const imagePath = path.join("/var/www/ktmguide/images", imageFileName);

      // Delete the record from the database
      await query("DELETE FROM qsl_cards WHERE id = $1", [id]);

      // Delete the file from storage
      if (fs.existsSync(imagePath)) {
        fs.unlinkSync(imagePath);
      }

      return res.status(200).json({ message: "QSL card deleted successfully" });
    } catch (error) {
      console.error("Error deleting QSL card:", error);
      return res.status(500).json({ error: "Internal Server Error" });
    }
  }

  return res.status(405).json({ error: "Method Not Allowed" });
}
