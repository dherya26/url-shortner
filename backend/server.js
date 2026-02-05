require("dotenv").config({ path: __dirname + "/.env" });

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const urlRoutes = require("./routes/urlRoutes");
const authRoutes = require("./routes/authRoutes");
const User = require("./models/User");

const app = express();
app.use(cors());
app.use(express.json());

// Handle JSON parse errors
app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({ error: 'Invalid JSON' });
  }
  next();
});

/* ROUTES — ORDER MATTERS */
// Mount API routes under /api to match frontend baseURL
app.use("/api/auth", authRoutes);
app.use("/api", urlRoutes);

// Public redirect for short codes (root-level route)
const Url = require("./models/Url");
app.get("/:shortCode", async (req, res) => {
  try {
    const url = await Url.findOne({ shortCode: req.params.shortCode });
    if (!url) return res.status(404).send("Not found");
    url.clicks += 1;
    await url.save();
    return res.redirect(url.originalUrl);
  } catch (err) {
    console.error("Redirect error:", err);
    return res.status(500).send("Server error");
  }
});

const PORT = process.env.PORT || 5000

/* MongoDB (optional for dev smoke runs) */
if (process.env.MONGO_URI) {
  mongoose
    .connect(process.env.MONGO_URI)
    .then(() => console.log("MongoDB connected successfully"))
    .catch(err => console.error("MongoDB error:", err));
} else {
  console.warn('No MONGO_URI provided — skipping MongoDB connection (dev mode)');
}

/* Test */
app.get("/", (req, res) => {
  res.send("Server is running successfully");
});

app.listen(PORT, () => {
  console.log(`Server started on port ${PORT}`)
});


/* CREATE USER */
const bcrypt = require("bcryptjs");

app.post("/create-user", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        error: "All fields (name, email, password) are required",
      });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({
        error: "Email already exists",
      });
    }

    // 🔐 HASH PASSWORD
    const hashedPassword = await bcrypt.hash(password, 10);

    const user = new User({
      name,
      email,
      password: hashedPassword,
    });

    await user.save();

    res.status(201).json({
      message: "User created successfully",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (error) {
    console.error("Create user error:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});
