// API Service Functions for backend interaction

const API_BASE_URL = 'http://localhost:5000/api';

// Products API module for Firebase
export const productsAPI = {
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
        const response = await fetch(`${API_BASE_URL}/listings/${id}`, {
            method: 'DELETE',
        });
        return await response.json();
    },

    // Update product status (when purchasing a product, it should change status so it cannot be bought)
    updateProductStatus: async (id, status) => {
        const response = await fetch(`${API_BASE_URL}/listings/${id}/status`, {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ status }),
        });
        return await response.json();
    }
};

// Favorites API module for Firebase
export const favoritesAPI = {
    getFavorites: async (userId) => {
        const response = await fetch(`${API_BASE_URL}/favorites/${userId}`);
        return await response.json();
    },

    addFavorite: async (userId, productId) => {
        const response = await fetch(`${API_BASE_URL}/favorites`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ userId, productId }),
        });
        return await response.json();
    },

    removeFavorite: async (userId, productId) => {
        const response = await fetch(`${API_BASE_URL}/favorites/${userId}/${productId}`, {
            method: 'DELETE',
        });
        return await response.json();
    }
};

// Cart API module for Firebase
export const cartAPI = {
    getCart: async (userId) => {
        const response = await fetch(`${API_BASE_URL}/cart/${userId}`);
        return await response.json();
    },

    addToCart: async (userId, product) => {
        const response = await fetch(`${API_BASE_URL}/cart`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ userId, product }),
        });
        return await response.json();
    },

    removeFromCart: async (cartItemId) => {
        const response = await fetch(`${API_BASE_URL}/cart/${cartItemId}`, {
            method: 'DELETE',
        });
        return await response.json();
    },

    checkout: async (userId) => {
        const response = await fetch(`${API_BASE_URL}/cart/user/${userId}`, {
            method: 'DELETE',
        });
        return await response.json();
    }
};