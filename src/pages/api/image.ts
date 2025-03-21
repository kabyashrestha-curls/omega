import { NextApiRequest, NextApiResponse } from 'next';
import sharp from 'sharp';
import fetch from 'node-fetch';
import FormData from 'form-data';
import { Blob } from 'buffer';

export const config = {
  api: {
    bodyParser: false,
  },
};

const generateCacheKey = (url: string, width: number, height: number) => {
  return `${encodeURIComponent(url)}-${width}-${height}`;
};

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
  file: Express.Multer.File;
}

const uploadToCustomAPI = async (fileBuffer: Buffer, fileName: string) => {
  const formData = new FormData(); // Create FormData instance

  // Append the image buffer as a stream (using 'file' as the field name)
  formData.append('file', fileBuffer, { filename: fileName, contentType: 'image/jpeg' });

  // Make sure to set the correct headers for FormData
  const response = await fetch('https://ktmguide.curllabs.com/app/api/upload.php', {
    method: 'POST',
    body: formData,
    headers: formData.getHeaders(), // Automatically add necessary headers for form-data
  });

  const data = await response.json();
  if (response.ok && data.imageUrl) {
    return data.imageUrl; // Return the image URL from your PHP API
  } else {
    throw new Error('Failed to upload image to custom API');
  }
};

export default async function handler(req: NextApiRequestWithFile, res: NextApiResponse) {
  const { url, width, height } = req.query;

  if (!url || !width || !height) {
    return res.status(400).json({ error: 'Missing required query parameters' });
  }

  try {
    console.log('Starting image processing...');

    // Generate a unique cache key based on the image URL and dimensions
    const cacheKey = generateCacheKey(url as string, Number(width), Number(height));
    console.log(`Generated cache key: ${cacheKey}`);

    // Decode the image URL and fetch the original image
    const imageUrl = decodeURIComponent(url as string);
    console.log(`Fetching image from URL: ${imageUrl}`);
    const originalImage = await fetch(imageUrl);

    if (!originalImage.ok) {
      return res.status(404).json({ error: 'Image not found' });
    }

    console.log('Image fetched successfully.');

    // Fetch the image buffer
    const buffer = await originalImage.buffer();
    console.log('Image buffer fetched.');

    // Resize the image with sharp
    const resizedImage = await sharp(buffer)
  .resize({
    width: Number(width),
    height: Number(height),
    fit: sharp.fit.inside,
    withoutEnlargement: true,
    kernel: sharp.kernel.lanczos3,  // High-quality resizing filter
  })
  .jpeg({ quality: 100 })  // Increase JPEG quality
  .toBuffer();

    console.log('Image resized successfully.');

    // Upload the resized image to your custom PHP API
    const imageUrlFromStorage = await uploadToCustomAPI(resizedImage, `resized-${cacheKey}.jpg`);
    console.log('Image uploaded to custom API successfully.');

    // Set headers for caching and return the resized image
    res.setHeader('Content-Type', 'image/jpeg');
    res.setHeader('Cache-Control', 'public, max-age=86400, immutable');

    return res.redirect(302, imageUrlFromStorage);
  } catch (error) {
    console.error('Error processing image:', error);
    return res.status(500).json({ error: 'Error resizing image' });
  }
}
