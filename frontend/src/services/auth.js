// Authentication service functions
// Handles login, logout, and token management

export const authService = {
    // Check if user is authenticated
    isAuthenticated: () => {
        return localStorage.getItem('sjsuMarketplaceUser') !== null;
    },

    // Get current user
    getCurrentUser: () => {
        const userStr = localStorage.getItem('sjsuMarketplaceUser');
        // Return parsed user object or null if not found
        return userStr ? JSON.parse(userStr) : null;
    },

    // Login user
    login: (user) => {
        // Simulate login by storing user data in localStorage
        localStorage.setItem('sjsuMarketplaceUser', JSON.stringify(userData));
        return Promise.resolve(userData);
    },

    // Logout user
    logout: () => {
        // Remove user data from localStorage
        localStorage.removeItem('sjsuMarketplaceUser');
        return Promise.resolve();
    },

    // Register user
    register: (userData) => {
        // Simulate registration by storing user data in localStorage
        localStorage.setItem('sjsuMarketplaceUser', JSON.stringify({
            email: userData.email,
            name: userData.email.split('@')[0]
        }));
        // Return the registered user data
        return Promise.resolve({
            email: userData.email,
            name: userData.email.split('@')[0]
        });
    }
};