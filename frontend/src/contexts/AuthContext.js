// Managing user authentication state

import React, {createContext, useState, useContext, useEffect} from 'react';
import { 
    registerUser,
    loginUser,
    logoutUser,
    onAuthStateChangedListener,
    sendVerificationEmail,
    reloadUser
} from '../firebase/auth';
import { getAuth } from 'firebase/auth';

const AuthContext = createContext();

// Custom hook to use the AuthContext
export function useAuth(){
    return useContext(AuthContext);
}

// AuthProvider component to wrap around the app
export function AuthProvider({children}){
    const [user, setUser] = useState(null); // User state to hold authenticated user info
    const [loading, setLoading] = useState(true);
    const [emailVerificationSent, setEmailVerificationSent] = useState(false);
    const [pendingVerification, setPendingVerification] = useState(false);

    // Register new user
    const register = async (email, password) => {
        try {
            console.log('Starting registration for:', email);
            const firebaseUser = await registerUser(email, password);
            console.log('User registered, sending verification email...');

            // Send verification email immediately after registration
            await sendVerificationEmail(firebaseUser);
            console.log('Verification email sent to:', email);

            setEmailVerificationSent(true);
            setPendingVerification(true);

            // Create user profile in Firestore
            await fetch('/api/users', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    uid: firebaseUser.uid,
                    email: firebaseUser.email,
                    name: firebaseUser.email.split('@')[0],
                    emailVerified: false,
                    createdAt: new Date().toISOString()
                }),
            });

            console.log('User profile created in Firestore');
            return firebaseUser;
        } catch (error) {
            console.error('Registration error:', error);
            setEmailVerificationSent(false);
            setPendingVerification(false);
            throw error;
        }
    };

    // Resend verification email
    const resendVerificationEmail = async () => {
        try {
            const auth = getAuth();
            const user = auth.currentUser;

            if(user) {
                await sendVerificationEmail(user);
                setEmailVerificationSent(true);
                console.log('Verification email resent to:', user.email);
                return true;
            }
            return false;
        } catch (error) {
            console.error('Error resending verification email:', error);
            throw error;
        }
    };

    // Check and reload user email verification status
    const checkEmailVerification = async () => {
        try {
            const auth = getAuth();
            const user = auth.currentUser;

            if(user) {
                console.log('Checking email verification for:', user.email);
                console.log('Current verified status:', user.emailVerified);
                // Reload the user to get fresh data from Firebase
                await user.reload();
                await user.reload();    // Double reload to ensure fresh data
                const updatedUser = getAuth().currentUser;
                console.log('After reload - verified status:', updatedUser.emailVerified);

                const userData = {
                    uid: updatedUser.uid,
                    email: updatedUser.email,
                    name: updatedUser.displayName || updatedUser.email.split('@')[0],
                    emailVerified: updatedUser.emailVerified
                }

                setUser(userData);

                if (updatedUser.emailVerified){
                    setPendingVerification(false);
                    setEmailVerificationSent(false);
                    console.log('Email verified successuflly.');
                } else {
                    console.log('Email still not verified');
                }

                return user.emailVerified;
            }
            console.log('No user found when checking verification');
            return false;
        } catch (error) {
            console.error('Error checking email verification:', error);
            console.error('Error details:', error.message, error.code);
            throw new Error('Unable to check verification status. Please try logging out and back in.');
        }
    };

    // Login user
    const login = async (email, password) => {
        try {
            const firebaseUser = await loginUser(email, password);
            // Check if email is verified
            if (!firebaseUser.emailVerified) {
                console.log('User logged in but email not verified');
                setPendingVerification(true);
            } else {
                setPendingVerification(false);
            }
            return firebaseUser;
        } catch (error) {
            console.error('Login error:', error);
            throw error;
        }
    };

    // Function to handle user logout
    const logout = async () => {
        try {
            await logoutUser();
            setUser(null);
        } catch (error) {
            console.error('Logout error:', error);
            throw error;
        }
    };

    // Listen for auth state changes
    useEffect(() => {
        const unsubscribe = onAuthStateChangedListener(async (firebaseUser) => {
            console.log('Auth state changed:', firebaseUser ? firebaseUser.email : 'No user');
            if(firebaseUser) {
                // User is signed in
                const userData = {
                    uid: firebaseUser.uid,
                    email: firebaseUser.email,
                    name: firebaseUser.displayName || firebaseUser.email.split('@')[0],
                    emailVerified: firebaseUser.emailVerified
                };
                setUser(userData);

                // Set pending verification if user exists but email isn't verified
                if (firebaseUser && !firebaseUser.emailVerified) {
                    setPendingVerification(true);
                } else {
                    setPendingVerification(false);
                    setEmailVerificationSent(false);
                }

                console.log('User state set:', userData);
                console.log('Email verified:', firebaseUser.emailVerified);
                console.log('Pending verification:', !firebaseUser.emailVerified);

            } else {
                // User is signed out
                setUser(null);
                setPendingVerification(false);
                setEmailVerificationSent(false);
            }
            setLoading(false);
        });
        return unsubscribe;
    }, []);

    // Value to be provided to consuming components
    const value = {
        user,
        register,
        login,
        logout,
        loading,
        emailVerificationSent,
        pendingVerification,
        resendVerificationEmail,
        checkEmailVerification
    };

    // Rendering the AuthContext provider with the user state and auth functions
    return(
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
}