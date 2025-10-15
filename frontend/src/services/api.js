// API Service Functions for backend interaction

// Replace with actual backend URL or use variable
const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:3001/api';

export const apiService = {
    // Product endpoints
    getProducts: async () => {
        // Fetch from backend for future development
        return Promise.resolve([]);
    },

    // Fetch a single product by ID
    getProduct: async (id) => {
        return Promise.resolve(null);
    },

    // Create a new product
    createProduct: async (product) => {
        return Promise.resolve({...product, id: Date.now()});
    },

    // Update an existing product
    updateProduct: async (id, product) => {
        return Promise.resolve({...product, id});
    },

    // Delete a product by ID
    deleteProduct: async (id) => {
        return Promise.resolve();
    },

    // User endpoints
    // Simulate user login
    login: async (credentials) => {
        return Promise.resolve({user: {email: credentials.email, name: credentials.email.split('@')[0]}});
    },

    // Simulate user registration
    register: async (userData) => {
        return Promise.resolve({user: {email: userData.email, name: userData.email.split('@')[0]}});
    },

    // Cart endpoints
    // Fetch current cart items
    getCart: async () => {
        return Promise.resolve([]);
    },

    // Add item to cart
    addToCart: async (product) => {
        return Promise.resolve();
    },

    // Remove item from cart by product ID
    removeFromCart: async (productId) => {
        return Promise.resolve();
    },

    // Simulate checkout process
    checkout: async () => {
        return Promise.resolve();
    }
};