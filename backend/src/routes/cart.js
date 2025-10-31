const express = require("express");
const router = express.Router();
const { db } = require("../config/firebase");
const { messaging } = require("firebase-admin");

// Get user's cart
router.get("/:userId", async (req, res) => {
    try {
        const snapshot = await db.collection("cart")
            .where("userId", "==", req.params.userId)
            .get();

        const cartItems = snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        }));
        res.json(cartItems);
    } catch (error) {
        console.error("Error fetching cart:", error);
        res.status(500).json({ message: "Error fetching cart", error});
    }
});

// Add to cart
router.post("/", async (req, res) => {
    try {
        const { userId, product } = req.body;

        const cartRef = db.collection("cart").doc();
        await cartRef.set({
            userId,
            product,
            addedAt: new Date().toISOString()
        });

        res.json({ success: true, id: cartRef.id, message: "Added to cart"});
    } catch (error) {
        console.error("Error adding to cart:", error);
        res.status(500).json({ message: "Error adding to cart", error});
    }
});

// Remove from cart
router.delete("/:cartItemId", async (req, res) => {
    try {
        await db.collection("cart").doc(req.params.cartItemId).delete();
        res.json({ success: true, message: "Removed from cart"});
    } catch (error) {
        console.error("Error removing from cart:", error);
        res.status(500).json({ message: "Error removing from cart", error});
    }
});

// Clear cart (used for checkout)
router.delete("/user/:userId", async (req, res) => {
    try {
        const snapshot = await db.collection("cart")
            .where("userId", "==", req.params.userId)
            .get();

        const batch = db.batch();
        snapshot.docs.forEach(doc => {
            batch.delete(doc.ref);
        });

        await batch.commit();
        res.json({ success: true, message: "Cart cleared" });
    } catch (error) {
        console.error("Error clearing cart:", error);
        res.status(500).json({ message: "Error clearing cart", error });
    }
});

module.exports = router;