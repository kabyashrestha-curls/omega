export const config = {
    runtime: "nodejs", // Ensure Node.js runtime is used
  };
  
  import { NextApiRequest, NextApiResponse } from "next";
  import { query } from "../../lib/dbs";
  import crypto from "crypto";
  
  const randomNames = ["Alex", "Jordan", "Casey", "Taylor", "Sam", "Morgan", "Jamie", "Drew", "Riley", "Skyler"];
  
  const getRandomName = () => randomNames[Math.floor(Math.random() * randomNames.length)];
  
  const handler = async (req: NextApiRequest, res: NextApiResponse) => {
    try {
      if (req.method !== "POST") {
        return res.status(405).json({ error: "Method Not Allowed" });
      }
  
      const { phone } = req.body;
      console.log("Received phone:", phone);
  
      if (!phone) return res.status(400).json({ error: "Phone is required" });
  
      // Check if the user already exists
      let user = await query("SELECT id, email FROM users WHERE phone = $1", [phone]);
      console.log("User found:", user.rows.length);
  
      // If the user does not exist, create a new one with a random name
      if (user.rows.length === 0) {
        user = await query("INSERT INTO users (phone, name) VALUES ($1, $2) RETURNING id, email", [phone, getRandomName()]);
        console.log("New user created:", user.rows[0]);
      }
  
      // Generate OTP
      const otp = crypto.randomInt(100000, 999999).toString();
      console.log("Generated OTP:", otp);
  
      // Store OTP in the database
      await query("INSERT INTO otps (phone, otp, created_at) VALUES ($1, $2, NOW())", [phone, otp]);
  
      // Prepare the form data for the SMS request
      const formData = new URLSearchParams();
      formData.append("token", process.env.SPARROW_SMS_TOKEN!);
      formData.append("from", process.env.SPARROW_SMS_SENDER!);
      formData.append("to", phone);
      formData.append("text", `Your OTP is ${otp}`);
  
      // Send OTP via Sparrow SMS API
      const response = await fetch("http://api.sparrowsms.com/v2/sms/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: formData.toString(),
      });
  
      // Handle the SMS response
      const textResponse = await response.text();
      console.log("Sparrow SMS response:", textResponse);
  
      let smsResponse;
      try {
        smsResponse = JSON.parse(textResponse);
      } catch (e) {
        console.error("Error parsing SMS response:", e);
      }
  
      // Return the appropriate response based on the SMS status
      if (response.ok) {
        if (smsResponse && smsResponse.response_code === 200) {
          return res.status(200).json({ success: true, message: smsResponse.response });
        } else {
          const errorMessage = smsResponse ? smsResponse.response : "Unknown error";
          return res.status(403).json({ error: errorMessage });
        }
      } else {
        return res.status(500).json({ error: "Failed to send OTP due to network issue" });
      }
    } catch (error) {
      console.error("Error in send-otp API:", error);
      return res.status(500).json({ error: "Internal Server Error" });
    }
  };
  
  export default handler;
  