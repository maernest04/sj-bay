// Managing application data such as products, favorites, cart, and fileters

import React, {createContext, useState, useContext, useEffect, use} from 'react';
import { useAuth } from './AuthContext';
import { productsAPI, favoritesAPI, cartAPI } from '../services/api';
import { categories } from '../utils/constants';

const AppContext = createContext();

// Custom hook to use the AppContext
export function useApp(){
    return useContext(AppContext);
}

// AppProvider component to wrap the application and provide context values
export function AppProvider({children}){
    // State variables
    const { user } = useAuth();
    const [products, setProducts] = useState([]);
    const [filteredProducts, setFilteredProducts] = useState([]);
    const [favorites, setFavorites] = useState([]);
    const [cart, setCart] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All'); // Default to 'All' categories
    const [loading, setLoading] = useState(true);

    // Load products from Firebase
    useEffect(() => {
        const loadProducts = async () => {
            try {
                setLoading(true);
                const productsData = await productsAPI.getProducts();
                setProducts(productsData);
                setFilteredProducts(productsData);
            } catch (error) {
                console.error('Error loading products:', error);
            } finally {
                setLoading(false);
            }
        };
        loadProducts();
    }, []); // Empty dependency array ensures this runs only once on mount

    // Load user-specific data when user changes
    useEffect(() => {
        const loadUserData = async () => {
            if(user) {
                try {
                    // Load favorites
                    const favoritesData = await favoritesAPI.getFavorites(user.uid);
                    setFavorites(favoritesData);

                    // Load cart
                    const cartData = await cartAPI.getCart(user.uid);
                    setCart(cartData.map(item => ({
                        ...item.product,
                        cartItemId: item.id
                    })));
                } catch (error) {
                    console.error('Error loading user data:', error);
                }
            } else {
                // Clean user specific data when logged out
                setFavorites([]);
                setCart([]);
            }
        };
        loadUserData();
    }, [user]);

    // Update filtered products when search term or category changes
    useEffect(() => {
        let result = products;

        if (searchTerm) {
            result = result.filter(product =>
                product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                product.description.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }

        if (selectedCategory !== 'All') {
            result = result.filter(product => product.category === selectedCategory);
        }

        setFilteredProducts(result);
    }, [searchTerm, selectedCategory, products]);

    // Toggle favorite with Firebase
    const toggleFavorite = async (productId) => {
        if(!user) {
            alert('Please login to add favorites');
            return;
        }

        try {
            if(favorites.includes(productId)) {
                // Remove from favorites
                await favoritesAPI.removeFavorite(user.uid, productId);
                setFavorites(prev => prev.filter(id => id !== productId));
            } else {
                // Add to favorites
                await favoritesAPI.addFavorite(user.uid, productId);
                setFavorites(prev => [...prev, productId]);
            }
        } catch (error) {
            console.error('Error toggling favorite:', error);
            alert('Error updating favorites');
        }
    };

    // Add product with Firebase
    const addProduct = async (product) => {
        try {
            const newProduct = await productsAPI.createProduct(product);
            setProducts(prev => [newProduct, ...prev]);
            return newProduct;
        } catch (error) {
            console.error('Error adding product:', error);
            throw error;
        }
    };

    // Edit product with Firebase
    const editProduct = async (productId, updatedProduct) => {
        try {
            await productsAPI.updateProduct(productId, updatedProduct);
            setProducts(prev => prev.map(p => 
                p.id === productId ? { ...p, ...updatedProduct} : p
            ));
        } catch (error) {
            console.error('Error updating product:', error);
            throw error;
        }
    };

    // Remove product with Firebase
    const removeProduct = async (productId) => {
        try {
            await productsAPI.deleteProduct(productId);
            setProducts(prev => prev.filter(p => p.id !== productId));
            // Also remove from local favorites and cart
            setFavorites(prev => prev.filter(id => id !== productId));
            setCart(prev => prev.filter(item => item.id !== productId));
        } catch (error) {
            console.error('Error deleting product:', error);
            throw error;
        }
    };

    // Add to cart with firebase
    const addToCart = async (product) => {
        if(!user) {
            alert('Please login to add items to cart');
            return;
        }

        try {
            const result = await cartAPI.addToCart(user.uid, product);
            setCart(prev => [...prev, {
                ...product,
                cartItemId: result.id
            }]);
        } catch (error) {
            console.error('Error adding to cart:', error);
            alert('Error adding item to cart');
        }
    };

    // Removing from cart with Firebase
    const removeFromCart = async (cartItemId) => {
        try {
            await cartAPI.removeFromCart(cartItemId);
            setCart(prev => prev.filter(item => item.cartItemId !== cartItemId));
        } catch (error) {
            console.error('Error removing from cart:', error);
            alert('Error removing item from cart');
        }
    };

    // Checkout with Firebase
    const checkout = async () => {
        if (!user) return;

        try {
            await cartAPI.checkout(user.uid);
            setCart([]);
            alert('Checkout successful! Thank you for your purchase.');
        } catch (error) {
            console.error('Error during checkout:', error);
            alert('Error during checkout');
        }
    };

    const value = {
        products,
        filteredProducts,
        favorites,
        searchTerm,
        setSearchTerm,
        selectedCategory,
        setSelectedCategory,
        categories,
        cart,
        loading,
        toggleFavorite,
        addProduct,
        editProduct,
        removeProduct,
        addToCart,
        removeFromCart,
        checkout
    };

    return (
        <AppContext.Provider value={value}>
            {children}
        </AppContext.Provider>
    );
}