import fetch from "node-fetch";

export async function notifyUsers(
  title: string,
  message: string,
  url?: string,
  imageUrl?: string
) {
  const ONE_SIGNAL_APP_ID = process.env.ONESIGNAL_APP_ID;
  const ONE_SIGNAL_API_KEY = process.env.ONESIGNAL_API_KEY;

  if (!ONE_SIGNAL_APP_ID || !ONE_SIGNAL_API_KEY) {
    console.error("OneSignal credentials missing in .env");
    return;
  }

  const body: any = {
    app_id: ONE_SIGNAL_APP_ID,
    included_segments: ["All"], // send to all subscribed users
    headings: { en: title },
    contents: { en: message },
  };

  if (url) body.url = url;          // opens the property link
  if (imageUrl) body.big_picture = imageUrl; // show image

  try {
    const response = await fetch("https://onesignal.com/api/v1/notifications", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Basic ${ONE_SIGNAL_API_KEY}`,
      },
      body: JSON.stringify(body),
    });

    const result = await response.json();
    console.log("Push notification sent:", result);
  } catch (error) {
    console.error("Error sending push notification:", error);
  }
}
