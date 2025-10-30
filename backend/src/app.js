const express = require("express");
const cors = require("cors");
require("dotenv").config();

// Importing Firebase
const { db } = require("./config/firebase");

// Initialize Express app
const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Default route for testing
app.get("/", (req, res) => {
  res.send("Backend is running");
});

// Import and use routes
const listingsRoute = require("./routes/listings");
const usersRoute = require("./routes/users");
const uploadRoute = require("./routes/upload");

app.use("/api/listings", listingsRoute);
app.use("/api/users",usersRoute);
app.use("/api/upload",uploadRoute);

app.get("/api/test", (req, res) => {
  res.json({ message: "Backend connection successful" });
});

// Start the server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Backend running on port ${PORT}`));

// Test Firebase connection
app.get("/api/test-firebase", async (req, res) => {
  try {
    const testRef = db.collection("test").doc("hello");
    await testRef.set({ message: "Firebase connected successfully!" });
    res.json({ message: "✅ Firebase connection successful" });
  } catch (error) {
    res.status(500).json({ message: "❌ Firebase connection failed", error });
  }
});
