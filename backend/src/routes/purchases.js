const express = require("express");
const router = express.Router();
const { db } = require("../config/firebase");

// ===============================
// GET all purchases for a user (by user ID)
// ===============================
router.get("/user/:userId", async (req, res) => {
    try {
        const snapshot = await db.collection("purchases")
            .where("buyerId", "==", req.params.userId)
            .orderBy("purchaseDate", "desc")
            .get();

        const purchases = snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        }));
        
        res.json(purchases);
    } catch (error) {
        console.error("Error fetching purchase history:", error);
        res.status(500).json({ message: "Error fetching purchase history", error });
    }
});

// ===============================
// GET all purchases for a user (by email)
// ===============================
router.get("/email/:userEmail", async (req, res) => {
    try {
        const snapshot = await db.collection("purchases")
            .where("buyerEmail", "==", req.params.userEmail)
            .orderBy("purchaseDate", "desc")
            .get();

        const purchases = snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        }));
        
        res.json(purchases);
    } catch (error) {
        console.error("Error fetching purchase history by email:", error);
        res.status(500).json({ message: "Error fetching purchase history", error });
    }
});

// ===============================
// POST (create) new purchase record
// ===============================
router.post("/", async (req, res) => {
    try {
        const {
            buyerId,
            buyerEmail,
            buyerName,
            sellerEmail,
            sellerName,
            productId,
            productTitle,
            productPrice,
            productCategory,
            productImage,
            status = "completed",
            quantity = 1
        } = req.body;

        // Validate required fields
        if (!buyerId || !buyerEmail || !sellerEmail || !productId || !productTitle) {
            return res.status(400).json({
                message: "Missing required purchase fields"
            });
        }

        const purchaseData = {
            buyerId,
            buyerEmail,
            buyerName: buyerName || buyerEmail.split('@')[0],
            sellerEmail,
            sellerName: sellerName || sellerEmail.split('@')[0],
            productId,
            productTitle,
            productPrice: parseFloat(productPrice) || 0,
            productCategory: productCategory || "General",
            productImage: productImage || "https://via.placeholder.com/200x200.png?text=Product+Image",
            purchaseDate: new Date().toISOString(),
            status,
            quantity: parseInt(quantity) || 1,
            createdAt: new Date().toISOString()
        };

        // Add to Firestore
        const docRef = await db.collection("purchases").add(purchaseData);

        res.status(201).json({ 
            id: docRef.id, 
            ...purchaseData,
            message: "Purchase recorded successfully" 
        });
    } catch (error) {
        console.error("Error creating purchase record:", error);
        res.status(500).json({ message: "Error creating purchase record", error });
    }
});

// ===============================
// GET single purchase by ID
// ===============================
router.get("/:id", async (req, res) => {
    try {
        const docRef = db.collection("purchases").doc(req.params.id);
        const doc = await docRef.get();

        if (!doc.exists) {
            return res.status(404).json({ message: "Purchase not found" });
        }

        res.json({ id: doc.id, ...doc.data() });
    } catch (error) {
        console.error("Error fetching purchase:", error);
        res.status(500).json({ message: "Error fetching purchase", error });
    }
});

module.exports = router;