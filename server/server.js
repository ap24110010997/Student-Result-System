const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const User = require("./models/User");
const Result = require("./models/Result");
const { demoUsers, demoResults } = require("./demoData");

const app = express();

//  Middleware
app.use(cors());
app.use(express.json());

const seedDemoUsers = async () => {
  for (const demoUser of demoUsers) {
    const exists = await User.exists({ username: demoUser.username });
    if (!exists) {
      const hashedPassword = await bcrypt.hash(demoUser.password, 10);
      await User.create({ ...demoUser, password: hashedPassword });
      console.log(` Seeded demo user: ${demoUser.username}`);
    }
  }

  const demoResult = demoResults[0];

  const resultExists = await Result.exists({ rollNumber: demoResult.rollNumber });
  if (!resultExists) {
    const { _id, ...resultData } = demoResult;
    await Result.create(resultData);
    console.log(` Seeded demo result: ${demoResult.rollNumber}`);
  }
};

//  MongoDB Connection (FIXED for latest mongoose)
mongoose.connect(process.env.MONGO_URI || "mongodb://127.0.0.1:27017/resultDB", {
  serverSelectionTimeoutMS: 2000
})
  .then(async () => {
    console.log(" MongoDB Connected");
    await seedDemoUsers();
  })
  .catch((err) => {
    console.log(" DB Error:", err.message);
    console.log(" Demo mode active: use admin/admin123 or student/student123");
  });

//  Routes
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/results", require("./routes/resultRoutes"));

//  Test Route
app.get("/", (req, res) => {
  res.send(" API is running...");
});

app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    database:
      mongoose.connection.readyState === 1 ? "connected" : "demo-mode"
  });
});

//  Handle Unknown Routes (Debug Helper)
app.use((req, res) => {
  res.status(404).json({
    error: `Route not found: ${req.method} ${req.originalUrl}`
  });
});

//  Global Error Handler
app.use((err, req, res, next) => {
  console.error(" Server Error:", err.stack);
  res.status(500).json({
    error: "Internal Server Error"
  });
});

//  Start Server
const PORT = process.env.PORT || 5002;
app.listen(PORT, () => {
  console.log(` Server running on http://localhost:${PORT}`);
});
