import {
    ref,
    uploadBytes,
    getDownloadURL,
} from 'firebase/storage';
import { storage } from './config';

// Upload image to Firebase Storage
export const uploadImage = async (file, userId) => {
    try {
        // Create a unique filename
        const timestamp = Date.now();
        const fileExtension = file.name.split('.').pop();
        const fileName = `products/${userId}_${timestamp}.${fileExtension}`;

        // Create storage reference
        const storageRef = ref(storage, fileName);
        // Upload file
        const snapshot = await uploadBytes(storageRef, file);
        // Get download URL
        const downloadURL = await getDownloadURL(snapshot.ref);

        return downloadURL;
    } catch (error) {
        console.error('Error uploading image:', error);
        throw error;
    }
};