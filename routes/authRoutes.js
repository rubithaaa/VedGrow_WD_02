const express = require("express");
const router = express.Router();

const User = require("../models/User");
const authMiddleware = require("../middleware/authMiddleware");
const { register, login } = require("../controllers/authController");

// ================= TEST =================
router.get("/test", (req, res) => {
  res.json({ message: "AUTH ROUTES WORKING" });
});

// ================= REGISTER =================
router.post("/register", register);

// ================= LOGIN =================
router.post("/login", login);

// ================= VERIFY EMAIL =================
router.get("/verify/:token", async (req, res) => {
  try {
    const user = await User.findOne({
      verificationToken: req.params.token,
    });

    if (!user) {
      return res.status(400).json({ message: "Invalid token" });
    }

    user.isVerified = true;
    user.verificationToken = null;

    await user.save();

    res.json({ message: "Email verified successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ================= PROFILE (IMPORTANT FOR YOUR 404 TEST) =================
router.get("/profile", authMiddleware, (req, res) => {
  res.json({
    message: "PROFILE ACCESS GRANTED",
    user: req.user,
  });
});

module.exports = router;
