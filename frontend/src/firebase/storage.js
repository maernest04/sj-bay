import {
    ref,
    uploadBytes,
    getDownloadURL,
    deleteObject
} from 'firebase/storage';
import { storage } from './config';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Upload image to Firebase Storage
export const uploadImage = async (file, userId) => {
    try {
        console.log("Starting upload for user:", userId, "file:", file.name); // For debugging
        const formData = new FormData();
        formData.append("image", file);
        formData.append("userId", userId);

        const response = await fetch(`${API_BASE_URL}/upload`, {
            method: 'POST',
            body: formData,
        });
        console.log("Upload response status:", response.status); // Debug log

        if(!response.ok) {
            const errorText = await response.text();
            console.error("Upload failed:", response.status, errorText);
            throw new Error('Upload failed');
        }

        const data = await response.json();
        console.log("Upload successful, image URL:", data.imageUrl); // Debug log
        return data.imageUrl;
    } catch (error) {
        console.error('Error uploading image:', error);
        throw error;
    }
};

// Delete image from Storage
export const deleteImage = async (imageUrl) => {
    try {
        // Extract the path from the URL
        const matches = imageUrl.match(/products%2F([^?]+)/);
        if (matches && matches[1]) {
            const fileName = `products/${matches[1]}`;
            const storageRef = ref(storage, fileName);
            await deleteObject(storageRef);
        }
    } catch (error) {
        console.error('Error deleting image:', error);
        throw error;
    }
};