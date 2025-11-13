const express = require("express");
const router = express.Router();

const { db } = require("../config/firebase"); // Import Firestore

// ===============================
// GET all listings
// ===============================
router.get("/", async (req, res) => {
  try {
    const snapshot = await db.collection("listings").get();
    const listings = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));
    res.json(listings);
  } catch (error) {
    console.error("Error fetching listings:", error);
    res.status(500).json({ message: "Error fetching listings", error });
  }
});

// ===============================
// GET single listing by ID
// ===============================
router.get("/:id", async (req, res) => {
  try {
    const docRef = db.collection("listings").doc(req.params.id);
    const doc = await docRef.get();

    if (!doc.exists) {
      return res.status(404).json({ message: "Listing not found" });
    }

    res.json({ id: doc.id, ...doc.data() });
  } catch (error) {
    console.error("Error fetching listing:", error);
    res.status(500).json({ message: "Error fetching listing", error });
  }
});

// ===============================
// POST (create) new listing
// ===============================
router.post("/", async (req, res) => {
  const { title, price, description, contact, category, image, seller, sellerEmail } = req.body;

  // Validate input
  if (!title || !price || !category || !seller) {
    return res.status(400).json({
      message: "Title, price, category, and seller required"
    });
  }

  try {
    const newListing = {
      title,
      price: parseFloat(price),
      category,
      description: description || "",
      image: image || "https://via.placeholder.com/200x200.png?text=Product+Image",
      contact: contact || "",
      seller,
      sellerEmail: sellerEmail || "",
      status: "active",
      postedDate: new Date().toISOString().split('T')[0],
      createdAt: new Date().toISOString(),
    };

    // Add to Firestore
    const docRef = await db.collection("listings").add(newListing);

    res.status(201).json({ id: docRef.id, ...newListing });
  } catch (error) {
    console.error("Error adding listing:", error);
    res.status(500).json({ message: "Error adding listing", error });
  }
});

// ===============================
// PUT (update) existing listing
// ===============================
router.put("/:id", async (req, res) => {
  const docRef = db.collection("listings").doc(req.params.id);

  try {
    const doc = await docRef.get();
    if (!doc.exists) {
      return res.status(404).json({ message: "Listing not found" });
    }

    await docRef.update(req.body);
    res.json({ message: "Listing updated successfully" });
  } catch (error) {
    console.error("Error updating listing:", error);
    res.status(500).json({ message: "Error updating listing", error });
  }
});

// ===============================
// DELETE listing by ID
// ===============================
router.delete("/:id", async (req, res) => {
  const docRef = db.collection("listings").doc(req.params.id);

  try {
    const doc = await docRef.get();
    if (!doc.exists) {
      return res.status(404).json({ message: "Listing not found" });
    }

    await docRef.delete();
    res.json({ message: "Listing deleted successfully" });
  } catch (error) {
    console.error("Error deleting listing:", error);
    res.status(500).json({ message: "Error deleting listing", error });
  }
});

// ===============================
// Endpoint to update product status
// ===============================
router.patch("/:id/status", async (req, res) => {
  try {
    const { status } = req.body;
    const docRef = db.collection("listings").doc(req.params.id);
    await docRef.update({status});
    res.json({success: true, message: "Product status updated" });
  } catch (error) {
    console.error("Error updating product status:", error);
    res.status(500).json({message: "Error updating product status", error});
  }
});

module.exports = router;
