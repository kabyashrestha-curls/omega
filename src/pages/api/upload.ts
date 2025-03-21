import fs from 'fs';
import path from 'path';
import { IncomingForm } from 'formidable';

// Ensure the upload directory exists (on the host machine)
const uploadDir = '/var/www/ktmguide/images'; // This matches the Apache folder on the host
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

export const config = {
  api: {
    bodyParser: false, // Disable body parser for file uploads
  },
};

const handler = (req: any, res: any) => {
  const form: any = new IncomingForm();
  form.uploadDir = uploadDir;  // Set the upload directory to Apache's folder
  form.keepExtensions = true;  // Keep the file's original extension

  form.parse(req, (err: any, fields: any, files: any) => {
    if (err) {
      res.status(500).json({ error: 'Something went wrong' });
      return;
    }

    // Assuming a single file upload, check if 'file' is an array or a single file
    const uploadedFile = Array.isArray(files.file) ? files.file[0] : files.file;

    if (!uploadedFile) {
      res.status(400).json({ error: 'No file uploaded' });
      return;
    }

    const filePath = path.join(uploadDir, uploadedFile.newFilename);

    // Respond with the URL where the file can be accessed
    const fileUrl = `http://147.93.131.37/images/${uploadedFile.newFilename}`;

    res.status(200).json({ success: true, fileUrl });
  });
};

export default handler;
