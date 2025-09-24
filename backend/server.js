const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const authRoutes = require("./routes/authRoutes");
const visitorRoutes = require("./routes/visitorRoutes");
const app = express();
app.use(cors());
app.use(express.json());

// 🔗 Kết nối MongoDB local
mongoose
  .connect("mongodb://localhost:27017/portfolio", {
    dbName: "portfolio", // Database name
  })
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

app.use("/api/auth", authRoutes);
app.use("/api/visitors", visitorRoutes);
app.listen(5000, () => console.log("🚀 Server running on port 5000"));
