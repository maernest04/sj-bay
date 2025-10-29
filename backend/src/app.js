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

// Default route for testing
app.get("/", (req, res) => {
  res.send("Backend is running");
});

// Import and use routes for listings
const listingsRoute = require("./routes/listings");
app.use("/api/listings", listingsRoute);

// Import and use routes for users
const usersRoute = require("./routes/users");
app.use("/api/users",usersRoute);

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
