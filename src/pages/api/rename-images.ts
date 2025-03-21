import { NextApiRequest, NextApiResponse } from 'next';
import { Client, SFTPWrapper } from 'ssh2'; // Ensure ssh2 package is installed
import { query } from '../../lib/db'; // Assuming your DB connection function
import path from 'path';

const sftpConfig = {
  host: '194.163.161.20',
  port: 22, // SSH default port
  username: 'root',
  password: 'Hmb#C4rm%3',
};

// Function to find the file on the server
const findFileOnServer = (sftp: SFTPWrapper, fileName: string) => {
  return new Promise((resolve, reject) => {
    sftp.readdir('/var/www/vhosts/curllabs.com/ktmguide.curllabs.com/app/api/uploads', (err, list) => {
      if (err) {
        reject(err);
        return;
      }

      const file = list.find(item => item.filename === fileName);
      if (file) {
        console.log(`Found file: ${fileName}`);
        resolve(file);
      } else {
        console.log(`File not found: ${fileName}`);
        reject(new Error(`File ${fileName} not found on the server`));
      }
    });
  });
};

// Function to rename a file on the server
const renameFileOnServer = async (oldName: string, newName: string) => {
  return new Promise((resolve, reject) => {
    const sshClient = new Client();

    sshClient.on('ready', () => {
      sshClient.sftp((err, sftp) => {
        if (err) {
          reject(err);
          return;
        }

        console.log(`Attempting to rename: ${oldName} to ${newName}`);

        findFileOnServer(sftp, oldName)
          .then((file) => {
            if (file) {
              const oldPath = `/var/www/vhosts/curllabs.com/ktmguide.curllabs.com/app/api/uploads/${oldName}`;
              const newPath = `/var/www/vhosts/curllabs.com/ktmguide.curllabs.com/app/api/uploads/${newName}`;

              sftp.rename(oldPath, newPath, (err) => {
                if (err) {
                  console.error('Error renaming file:', err);
                  reject(err);
                  return;
                }
                console.log(`File renamed from ${oldName} to ${newName}`);
                resolve(newName); // Return the new file name
              });
            } else {
              reject(new Error(`File ${oldName} not found on the server`));
            }
          })
          .catch(reject);
      });
    }).connect(sftpConfig);
  });
};

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
    if (req.method !== 'POST') {
      console.log("Invalid request method");
      return res.status(405).json({ error: 'Method Not Allowed' });
    }
  
    try {
      console.log("Fetching records from the database...");
      const fetchResult = await query('SELECT slug, image_urls FROM lists');
      console.log(`Fetched ${fetchResult.rows.length} records from the database`);
  
      if (fetchResult.rows.length === 0) {
        console.log("No records found");
        return res.status(404).json({ error: 'No records found' });
      }
  
      let progress = 0;
      const totalImages = fetchResult.rows.length;
      let totalFilesRenamed = 0;
  
      // Write initial progress
      res.setHeader('Content-Type', 'application/json');
      res.write(JSON.stringify({ progress }));
  
      for (const row of fetchResult.rows) {
        const { slug, image_urls } = row;
  
        console.log(`Processing record with slug: ${slug}`);
        console.log(`Original image URLs: ${JSON.stringify(image_urls)}`);
  
        if (image_urls.length > 0) {
          const firstUrl = image_urls[0]; // Get the first image URL
          console.log(`First image URL: ${firstUrl}`);
  
          if (!firstUrl || !firstUrl.startsWith('http')) {
            console.log(`Invalid URL: ${firstUrl} for slug: ${slug}`);
            continue; // Skip if invalid URL
          }
  
          const ext = path.extname(firstUrl);
          const baseName = path.basename(firstUrl, ext);
          
          // Dynamically generate a new name to ensure it differs
          const newFileName = `${slug}-${baseName === slug ? '2' : '1'}${ext}`; // Append '-2' if base name matches slug, otherwise '-1'
          const oldFileName = path.basename(firstUrl);
  
          console.log(`Original file name: ${oldFileName}`);
          console.log(`New file name: ${newFileName}`);
  
          // If the old name is the same as the new name, skip renaming
          if (oldFileName === newFileName) {
            console.log(`No renaming required for ${oldFileName}`);
            continue;
          }
  
          try {
            // Renaming the file on the server
            await renameFileOnServer(oldFileName, newFileName);
  
            const updatedUrls = [`https://ktmguide.curllabs.com/app/api/uploads/${newFileName}`, ...image_urls.slice(1)];
            console.log(`Updating database for slug ${slug} with new image URLs: ${updatedUrls}`);
            await query('UPDATE lists SET image_urls = $1 WHERE slug = $2', [updatedUrls, slug]);
  
            totalFilesRenamed++;
            progress = Math.round((totalFilesRenamed / totalImages) * 100);
            
            // Send progress update
            console.log(`Progress: ${progress}%`);
            res.write(JSON.stringify({ progress }));
          } catch (renameError) {
            console.error(`Error renaming file for slug ${slug}:`, renameError);
            // Log the error and continue with the next item
            continue;
          }
        } else {
          console.log(`No images available for slug ${slug}`);
        }
      }
  
      // Final response
      console.log("Renaming completed successfully");
      res.write(JSON.stringify({ message: 'Renaming completed', progress }));
      res.end();
  
    } catch (error) {
      console.error('Error during renaming:', error);
      res.status(500).json({ error: 'Error during renaming process' });
    }
  }
  
