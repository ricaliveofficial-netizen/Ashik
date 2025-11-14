import express from "express";
import cors from "cors";
import crypto from "crypto";

const app = express();
app.use(cors());
app.use(express.json());

// তোমার ZegoCloud info
const APP_ID = 436671143;
const SERVER_SECRET = "7d2bd0f580082ef3137d43bc1fe0e0db";

function generateToken(appID, serverSecret, userID, roomID) {
  const expire = 3600;
  const nonce = Math.floor(Math.random() * 999999);
  const timestamp = Math.floor(Date.now() / 1000) + expire;

  const payload = `${appID}${roomID}${userID}${nonce}${timestamp}`;
  const hash = crypto
    .createHmac("sha256", serverSecret)
    .update(payload)
    .digest("hex");

  return `${hash}_${nonce}_${timestamp}`;
}

app.post("/token", (req, res) => {
  const { userID, roomID } = req.body;

  const token = generateToken(APP_ID, SERVER_SECRET, userID, roomID);
  res.json({ token });
});

app.listen(3000, () => console.log("Token server running on 3000"));