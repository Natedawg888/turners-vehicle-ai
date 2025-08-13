const express = require("express");
const multer = require("multer");
const axios = require("axios");
const cors = require("cors");
const morgan = require("morgan");
require("dotenv").config();

const app = express();
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 8 * 1024 * 1024 },
});

const PORT = process.env.PORT || 8080;
const PREDICTION_URL = process.env.PREDICTION_URL;
const PREDICTION_KEY = process.env.PREDICTION_KEY;

if (!PREDICTION_URL || !PREDICTION_KEY) {
  console.warn("[WARN] PREDICTION_URL or PREDICTION_KEY is missing.");
}

app.use(cors());
app.use(morgan("dev"));
app.use(express.static("public"));

app.get("/health", (req, res) => res.json({ ok: true }));

app.post("/api/classify", upload.single("image"), async (req, res) => {
  try {
    if (!req.file)
      return res
        .status(400)
        .json({ error: 'No image uploaded (field "image").' });

    const azureResp = await axios.post(PREDICTION_URL, req.file.buffer, {
      headers: {
        "Prediction-Key": PREDICTION_KEY,
        "Content-Type": "application/octet-stream",
      },
      timeout: 15000,
    });

    const predictions = (azureResp.data?.predictions || []).sort(
      (a, b) => (b.probability || 0) - (a.probability || 0)
    );

    res.json({
      success: true,
      topPrediction: predictions[0] || null,
      predictions,
      raw: azureResp.data,
    });
  } catch (err) {
    console.error("Azure call failed:", err?.response?.data || err.message);
    res
      .status(500)
      .json({
        error: "Classification failed.",
        details: err?.response?.data || err.message,
      });
  }
});

app.listen(PORT, () => {
  console.log(`✅ Turners Vehicle AI server running on port ${PORT}`);
  console.log(`Static site: http://localhost:${PORT}/`);
});
