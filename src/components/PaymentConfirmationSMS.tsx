// pages/api/send-payment-sms.ts
import { NextApiRequest, NextApiResponse } from "next";

export const config = {
  runtime: "nodejs",
};

const handler = async (req: NextApiRequest, res: NextApiResponse) => {
  try {
    if (req.method !== "POST") {
      return res.status(405).json({ error: "Method Not Allowed" });
    }

    const { phone, transactionId, amount, remarks } = req.body;

    if (!phone || !transactionId || !amount) {
      return res.status(400).json({ error: "Phone, transaction ID, and amount are required" });
    }

    // Prepare message
    const message = `Payment Confirmed!
Transaction ID: ${transactionId}
Amount: ${amount}
Remarks: ${remarks || "N/A"}`;

    // Prepare form data for Sparrow SMS
    const formData = new URLSearchParams();
    formData.append("token", process.env.SPARROW_SMS_TOKEN!);
    formData.append("from", process.env.SPARROW_SMS_SENDER!);
    formData.append("to", phone);
    formData.append("text", message);

    // Send SMS via Sparrow API
    const response = await fetch("http://api.sparrowsms.com/v2/sms/", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: formData.toString(),
    });

    const textResponse = await response.text();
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
      return res.status(500).json({ error: "Failed to send SMS due to network issue" });
    }
  } catch (error) {
    console.error("Error in send-payment-sms API:", error);
    return res.status(500).json({ error: "Internal Server Error" });
  }
};

export default handler;
