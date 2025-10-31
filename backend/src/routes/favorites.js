const express = require("express");
const router = express.Router();
const { db } = require("../config/firebase");

// Get user's favorites
router.get("/:userId", async (req, res) => {
    try {
        const snapshot = await db.collection("favorites")
            .where("userId", "==", req.params.userId)
            .get();
        
            const favorites = snapshot.docs.map(doc => doc.data().productId);
            res.json(favorites);
    } catch (error) {
        console.error("Error fetching favorites:", error);
        res.status(500).json({message: "Error fetching favorites", error});
    }
});

// Adding to favorites
router.post("/", async (req, res) => {
    try {
        const { userId, productId } = req.body;

        const favoriteRef = db.collection("favorites").doc(`${userId}_${productId}`);
        await favoriteRef.set({
            userId,
            productId,
            createdAt: new Date().toISOString()
        });

        res.json({success: true, message: "Added to favorites"});
    } catch (error) {
        console.error("Error adding to favorites:", error);
        res.status(500).json({ message: "Error adding to favorites", error});
    }
});

// Removing from favorites
router.delete("/:userId/:productId", async (req, res) => {
    try {
        const favoriteRef = db.collection("favorites").doc(`${req.params.userId}_${req.params.productId}`);
        await favoriteRef.delete();

        res.json({ success: true, message: "Removed from favorites" });
    } catch (error) {
        console.error("Error removing from favorites:", error);
        res.status(500).json({ message: "Error removing from favorites", error });
    }
});

module.exports = router;