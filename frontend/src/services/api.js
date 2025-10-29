// API Service Functions for backend interaction

// Replace with actual backend URL or use variable
const API_BASE_URL = 'http://localhost:3001/api';

export const apiService = {
    // Products
    getProducts: async () => {
        // Fetching from backend
        const response = await fetch(`${API_BASE_URL}/listings`);
        return await response.json();
    },

    // Fetch a single product by ID
    getProduct: async (id) => {
        const response = await fetch(`${API_BASE_URL}/listings/${id}`);
        return await response.json();
    },

    // Create a new product
    createProduct: async (product) => {
        const response = await fetch(`${API_BASE_URL}/listings`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(product),
        });
        return await response.json();
    },

    // Update an existing product
    updateProduct: async (id, product) => {
        const response = await fetch(`${API_BASE_URL}/listings/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(product),
        });
        return await response.json();
    },

    // Delete a product by ID
    deleteProduct: async (id) => {
        const response = await fetch(`${API_BASE_URL}/listings/$${id}`, {
            method: 'DELETE',
        });
        return await response.json();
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