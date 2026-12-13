import {
  S3Client,
  HeadObjectCommand,
  PutObjectCommand,
} from "@aws-sdk/client-s3";
import axios from "axios";

const s3 = new S3Client({
  region: "ap-south-1",
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
  },
});

const BUCKET_NAME = process.env.AWS_S3_BUCKET_NAME;

export async function getCompanyLogo(symbol, logoUrl) {
  if (!BUCKET_NAME || !process.env.AWS_ACCESS_KEY_ID || !process.env.AWS_SECRET_ACCESS_KEY) {
    return logoUrl;
  }
  const key = `${symbol}.png`; // Save logos as 'AAPL.png', 'TSLA.png', etc.

  // Check if logo exists in S3
  try {
    await s3.send(new HeadObjectCommand({ Bucket: BUCKET_NAME, Key: key }), {
      abortSignal: AbortSignal.timeout(1500),
    });
    return `https://${BUCKET_NAME}.s3.amazonaws.com/${encodeURIComponent(key)}`;
  } catch (err) {
    if (err.name !== "NotFound") return logoUrl; // return original url if error isn't 'NotFound'
  }

  // Logo doesn't exist; fetch from FMP and upload to S3
  try {
    const response = await axios.get(logoUrl, { responseType: "arraybuffer", timeout: 1500 });
    if (!response.headers["content-type"]?.startsWith("image/png")) return logoUrl;
  await s3.send(
    new PutObjectCommand({
      Bucket: BUCKET_NAME,
      Key: key,
      Body: response.data,
      ContentType: "image/png",
    //   ACL: "public-read", // Make the logo public
    }),
    { abortSignal: AbortSignal.timeout(1500) }
  );

  return `https://${BUCKET_NAME}.s3.amazonaws.com/${encodeURIComponent(key)}`;
  }
  catch (error) {
    console.warn("Logo unavailable", symbol, error.name);
    return logoUrl; // Return original URL if error occurs
  }
  // finally {
  //   // Clean up the temporary file
  //   if (response && response.data) {
  //     fs.unlinkSync(response.data);
  //   }
  // }
}
