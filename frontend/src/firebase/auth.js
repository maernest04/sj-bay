import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut,
    onAuthStateChanged as firebaseOnAuthStateChanged,
    sendEmailVerification,
    reload,
    updatePassword,
    reauthenticateWithCredential,
    EmailAuthProvider
} from 'firebase/auth';
import { auth } from './config';

// Register new user
export const registerUser = async (email, password) => {
    try {
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        return userCredential.user;
    } catch (error) {
        throw error;
    }
};

// Login user
export const loginUser = async (email, password) => {
    try {
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        return userCredential.user;
    } catch (error) {
        throw error;
    }
};

// Logout user
export const logoutUser = async () => {
    try {
        await signOut(auth);
    } catch (error) {
        throw error;
    }
};

// Send verification email
export const sendVerificationEmail = async (user) => {
    try {
        await sendEmailVerification(user);
        console.log('Verification email sent to:', user.email);
    } catch (error) {
        console.error('Error sending verification email:', error);
        throw error;
    }
};

// Reload user data (to check email verification status)
export const reloadUser = async (user) => {
    try {
        await reload(user);
    } catch (error) {
        console.error('Error reloading user:', error);
        throw error;
    }
};

// Listen for auth state changes
export const onAuthStateChangedListener = (callback) => {
    return firebaseOnAuthStateChanged(auth, callback);
};

// Update user password
export const updateUserPassword = async (currentPassword, newPassword) => {
    try {
        const user = auth.currentUser;

        if (!user) {
            throw new Error('No user is currently signed in');
        }

        // Re-authenticate user first
        const credential = EmailAuthProvider.credential(user.email, currentPassword);
        await reauthenticateWithCredential(user, credential);

        // Update password
        await updatePassword(user, newPassword);
        return true;
    } catch (error) {
        console.error('Error updating password:', error);
        throw error;
    }
};