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

    // Register new user
    const register = async (email, password) => {
        try {
            const firebaseUser = await registerUser(email, password);

            // Send verification email immediately after registration
            await sendVerificationEmail(firebaseUser);
            setEmailVerificationSent(true);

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

            return firebaseUser;
        } catch (error) {
            console.error('Registration error:', error);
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
                await reloadUser(user);
                const updatedUser = {
                    uid: user.uid,
                    email: user.email,
                    name: user.displayName || user.email.split('@')[0],
                    emailVerified: user.emailVerified
                };
                setUser(updatedUser);
                return user.emailVerified;
            }
            return false;
        } catch (error) {
            console.error('Error checking email verification:', error);
            throw error;
        }
    };

    // Login user
    const login = async (email, password) => {
        try {
            const firebaseUser = await loginUser(email, password);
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
            if(firebaseUser) {
                // User is signed in
                const userData = {
                    uid: firebaseUser.uid,
                    email: firebaseUser.email,
                    name: firebaseUser.displayName || firebaseUser.email.split('@')[0],
                    emailVerified: firebaseUser.emailVerified
                };
                setUser(userData);
                // Reset verification sent flag if user verifies email
                if(firebaseUser.emailVerified) {
                    setEmailVerificationSent(false);
                }
            } else {
                // User is signed out
                setUser(null);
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