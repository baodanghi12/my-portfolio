// routes/visitorRoutes.js
const express = require("express");
const router = express.Router();
const Visitor = require("../models/Visitor");

// Lưu lượt truy cập
router.post("/track", async (req, res) => {
  try {
    const { ip, userAgent } = req.body;

    const visitor = new Visitor({
      ip,
      userAgent,
      visitedAt: new Date(),
    });

    await visitor.save();
    res.json({ message: "Tracked" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Lấy thống kê
router.get("/stats", async (req, res) => {
  try {
    const totalVisitors = await Visitor.countDocuments();
    const todayVisitors = await Visitor.countDocuments({
      visitedAt: { $gte: new Date(new Date().setHours(0,0,0,0)) },
    });

    res.json({ totalVisitors, todayVisitors });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
