const express = require("express");
const cors = require("cors");
require("dotenv").config();

// Importing Firebase
const { db } = require("./config/firebase");

// Initialize Express app
const app = express();

// Middleware
app.use(cors({
  origin: [
    'http://localhost:3000',  // Local dev
    'https://sj-bay.vercel.app'  // Vercel domain for deployment
  ],
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Default route for testing
app.get("/", (req, res) => {
  res.send("Backend is running");
});

// Import routes
const listingsRoute = require("./routes/listings");
const usersRoute = require("./routes/users");
const uploadRoute = require("./routes/upload");
const favoritesRoute = require("./routes/favorites");
const cartRoute = require("./routes/cart");
const purchaseRoutes = require('./routes/purchases');
// Use routes
app.use("/api/listings", listingsRoute);
app.use("/api/users", usersRoute);
app.use("/api/upload", uploadRoute);
app.use("/api/favorites", favoritesRoute);
app.use("/api/cart", cartRoute);
app.use("/api/purchases", purchaseRoutes);


app.get("/api/test", (req, res) => {
  res.json({ message: "Backend connection successful" });
});

// Start the server
const PORT = process.env.PORT || 8000;
app.listen(PORT, () => console.log(`Backend running on port ${PORT}`));

// Test Firebase connection
app.get("/api/test-firebase", async (req, res) => {
  try {
    const testRef = db.collection("test").doc("hello");
    await testRef.set({ message: "Firebase connected successfully!" });
    res.json({ message: "Firebase connection successful" });
  } catch (error) {
    res.status(500).json({ message: "Firebase connection failed", error });
  }
});
