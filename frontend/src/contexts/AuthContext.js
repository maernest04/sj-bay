// Managing user authentication state

import React, {createContext, useState, useContext, useEffect} from 'react';

const AuthContext = createContext();

// Custom hook to use the AuthContext
export function useAuth(){
    return useContext(AuthContext);
}

// AuthProvider component to wrap around the app
export function AuthProvider({children}){
    const [user, setUser] = useState(null); // User state to hold authenticated user info

    // On component mount, check for existing user session
    useEffect(() => {
        // Check if user data exists in localStorage on app load
        const savedUser = localStorage.getItem('sj-bayUser');
        if(savedUser){
            setUser(JSON.parse(savedUser)); // Parse and set user from localStorage
        }
    }, []); // Empty dependency array ensures this runs only once on mount

    // Function to handle user login
    const login = (userData) => {
        setUser(userData);
        localStorage.setItem('sj-bayUser', JSON.stringify(userData));
    };

    // Function to handle user logout
    const logout = () => {
        setUser(null);
        localStorage.removeItem('sj-bayUser');
    };

    // Value to be provided to consuming components
    const value = {
        user,
        login,
        logout
    };

    // Rendering the AuthContext provider with the user state and auth functions
    return(
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
}