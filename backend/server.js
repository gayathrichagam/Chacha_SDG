const express = require("express");
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const cors = require("cors");
const admin = require("firebase-admin");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

// Firebase Admin Init (use your service account JSON)
const serviceAccount = require("./firebaseServiceAccount.json");
admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
});

// MongoDB setup
mongoose
  .connect("mongodb://127.0.0.1:27017/chacha_auth", {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.error("MongoDB error:", err));

const userSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  password: String,
});
const User = mongoose.model("User", userSchema);

// Register via email/password
app.post("/api/register", async (req, res) => {
  const { email, password } = req.body;
  const existing = await User.findOne({ email });
  if (existing) return res.status(400).json({ error: "Email already exists" });
  const hashed = await bcrypt.hash(password, 10);
  const user = await User.create({ email, password: hashed });
  const token = jwt.sign({ userId: user._id }, "super_secret", { expiresIn: "1h" });
  res.json({ token });
});

// Login via email/password
app.post("/api/login", async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user || !(await bcrypt.compare(password, user.password))) {
    return res.status(400).json({ error: "Invalid credentials" });
  }
  const token = jwt.sign({ userId: user._id }, "super_secret", { expiresIn: "1h" });
  res.json({ token });
});

// Google Auth handler
app.post("/api/google-auth", async (req, res) => {
  const { idToken } = req.body;
  try {
    const decoded = await admin.auth().verifyIdToken(idToken);
    let user = await User.findOne({ email: decoded.email });
    if (!user) user = await User.create({ email: decoded.email });
    const token = jwt.sign({ userId: user._id }, "super_secret", { expiresIn: "1h" });
    res.json({ token });
  } catch (err) {
    res.status(401).json({ error: "Invalid Google token" });
  }
});

app.listen(6001, () => console.log("🚀 Server running on http://localhost:6001"));