const express = require("express");
const multer = require("multer");
const router = express.Router();
const { storage } = require("../config/firebase");

// Configure multer for file uploads
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB limit
  },
  fileFilter: (req, file, cb) => {
    // Check if file is an image
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed'), false);
    }
  }
});

// Upload image route
router.post("/", upload.single("image"), async (req, res) => {
  try {
    console.log("Upload request received"); // Debug log
    
    if (!req.file) {
      return res.status(400).json({ message: "No image file provided" });
    }

    const file = req.file;
    const userId = req.body.userId;
    
    console.log("Uploading file:", file.originalname, "for user:", userId); // Debug log

    // Create a unique filename
    const timestamp = Date.now();
    const fileExtension = file.originalname.split('.').pop();
    const fileName = `products/${userId}_${timestamp}.${fileExtension}`;

    // Create a reference to the file
    const fileRef = storage.file(fileName);

    // Upload the file to Firebase Storage
    await fileRef.save(file.buffer, {
      metadata: {
        contentType: file.mimetype,
      },
    });

    // Make the file public and get the URL
    await fileRef.makePublic();
    const publicUrl = `https://storage.googleapis.com/${storage.name}/${fileName}`;

    console.log("Upload successful:", publicUrl); // Debug log
    
    res.json({ 
      success: true,
      imageUrl: publicUrl 
    });
    
  } catch (error) {
    console.error("Upload error:", error);
    res.status(500).json({ 
      success: false,
      message: "Error uploading image", 
      error: error.message 
    });
  }
});

// Error handling middleware for multer
router.use((error, req, res, next) => {
  if (error instanceof multer.MulterError) {
    if (error.code === 'LIMIT_FILE_SIZE') {
      return res.status(400).json({ message: 'File too large. Maximum size is 5MB.' });
    }
  }
  res.status(500).json({ message: error.message });
});

module.exports = router;