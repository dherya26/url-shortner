const express = require("express");
const router = express.Router();
const Url = require("../models/Url");
const auth = require("../middleware/authMiddleware");

/*
|--------------------------------------------------
| POST /shorten (PUBLIC)
| Accepts { originalUrl } or { url } — returns full shortUrl
|--------------------------------------------------
*/
router.post("/shorten", async (req, res) => {
  try {
    const originalUrl = req.body.originalUrl || req.body.url;

    if (!originalUrl) {
      return res.status(400).json({ error: "originalUrl is required" });
    }

    // Global duplicate check
    const existing = await Url.findOne({ originalUrl });
    if (existing) {
      return res.json({
        message: "URL already shortened",
        shortUrl: `http://localhost:5000/${existing.shortCode}`,
      });
    }

    const shortCode = Math.random().toString(36).substring(2, 8);

    const newUrl = new Url({
      originalUrl,
      shortCode,
      user: req.user ? req.user.userId : undefined,
    });

    await newUrl.save();

    res.status(201).json({
      message: "URL shortened successfully",
      shortUrl: `http://localhost:5000/${shortCode}`,
    });
  } catch (error) {
    console.error("Shorten error:", error);
    res.status(500).json({ error: "Server error" });
  }
});

/*
|--------------------------------------------------
| GET /urls (PROTECTED)
| Return user's urls
|--------------------------------------------------
*/
router.get("/urls", auth, async (req, res) => {
  try {
    const urls = await Url.find({ user: req.user.userId }).sort({ createdAt: -1 });
    res.json(urls.map((url) => ({
      _id: url._id,
      originalUrl: url.originalUrl,
      shortCode: url.shortCode,
      shortUrl: `http://localhost:5000/${url.shortCode}`,
      clicks: url.clicks,
    })));
  } catch (error) {
    console.error("My URLs error:", error);
    res.status(500).json({ error: "Server error" });
  }
});

/*
|--------------------------------------------------
| GET /stats (PROTECTED)
| Return totalUrls and totalClicks for the user
|--------------------------------------------------
*/
router.get("/stats", auth, async (req, res) => {
  try {
    const urls = await Url.find({ user: req.user.userId });
    const totalUrls = urls.length;
    const totalClicks = urls.reduce((s, u) => s + (u.clicks || 0), 0);
    res.json({ totalUrls, totalClicks });
  } catch (error) {
    console.error("Stats error:", error);
    res.status(500).json({ error: "Server error" });
  }
});

/*
|--------------------------------------------------
| DELETE /urls/:id (PROTECTED)
| STEP 2: ownership protection
|--------------------------------------------------
*/
router.delete("/urls/:id", auth, async (req, res) => {
  try {
    const url = await Url.findOne({ _id: req.params.id, user: req.user.userId });

    if (!url) {
      return res.status(404).json({ error: "Not found or not authorized" });
    }

    await url.deleteOne();
    res.json({ message: "URL deleted successfully" });
  } catch (error) {
    console.error("Delete error:", error);
    res.status(500).json({ error: "Server error" });
  }
});

// NOTE: shortCode redirect handler is implemented in server.js at root path

module.exports = router;
