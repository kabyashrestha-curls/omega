export const config = {
    runtime: "nodejs",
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
  
      let user = await query("SELECT id, email FROM users WHERE phone = $1", [phone]);
      console.log("User found:", user.rows.length);
  
      if (user.rows.length === 0) {
        user = await query("INSERT INTO users (phone, name) VALUES ($1, $2) RETURNING id, email", [phone, getRandomName()]);
        console.log("New user created:", user.rows[0]);
      }
  
      const otp = crypto.randomInt(100000, 999999).toString();
      console.log("Generated OTP:", otp);
  
      await query("INSERT INTO otps (phone, otp, created_at) VALUES ($1, $2, NOW())", [phone, otp]);
  
      // Debugging API request
      console.log("Sending OTP via Sparrow SMS...");
  
      const formData = new URLSearchParams();
      formData.append("token", process.env.SPARROW_SMS_TOKEN!);
      formData.append("from", process.env.SPARROW_SMS_FROM!);
      formData.append("to", phone);
      formData.append("text", `Your OTP is ${otp}`);
  
      const response = await fetch("http://api.sparrowsms.com/v2/sms/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: formData.toString(),
      });
  
      const textResponse = await response.text();
      console.log("Sparrow SMS response:", textResponse);
  
      let smsResponse;
      try {
        smsResponse = JSON.parse(textResponse);
      } catch (e) {
        console.error("Error parsing SMS response:", e);
      }
  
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
  