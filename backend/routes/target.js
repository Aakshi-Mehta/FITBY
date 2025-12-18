const express = require("express");
const axios = require("axios");
const Submission = require("../models/submission");

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const input = req.body;
    const doc = await Submission.create({
      input,
      createdAt: new Date(),
      status: "pending",
    });

    const infRes = await axios.post(//sends data to AI Microservice
      `${process.env.INFERENCE_URL}/infer`, // ✅ Correct endpoint
      input, // ✅ Send plain JSON (not { input: ... })
      { timeout: 10000 }
    );

    doc.result = infRes.data;
    doc.status = "done";
    await doc.save();

    res.json(infRes.data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Inference failed" });
  }
});

module.exports = router; // ✅ CommonJS export
