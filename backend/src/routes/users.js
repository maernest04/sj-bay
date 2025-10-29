const express = require("express");
const router = express.Router();
const { db } = require("../config/firebase");

// Create or update user profile
router.post("/", async (req, res) => {
    const { uid, email, name } = req.body;

    if (!uid || !email){
        return res.status(400).json({message: "UID and email are required" });
    }

    try {
        const userData = {
            email,
            name: name || email.split('@')[0],
            createdAt: new Date().toISOString(),
            lastLogin: new Date().toISOString()
        };

        await db.collection("users").doc(uid).set(userData, {merge:true});
        res.json({message: "User profile updated successfully", user: userData});
    } catch (error) {
        console.error("Error updating user profile:", error);
        res.status(500).json({message: "Error updating user profile", error});
    }
});

// Get user profile
router.get("/:uid", async (req,res) => {
    try {
        const doc = await db.collection("users").doc(req.params.uid).get();

        if(!doc.exists) {
            return res.status(404).json({ message: "User not found" });
        }

        res.json({ id: doc.id, ...doc.data() });
    } catch (error) {
        console.error("Error fetching user:", error);
        RegExp.status(500).json({ message: "Error fetching user", error});
    }
});

module.exports = router;