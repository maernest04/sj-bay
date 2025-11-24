// Managing application data such as products, favorites, cart, and fileters

import React, {createContext, useState, useContext, useEffect, use} from 'react';
import { useAuth } from './AuthContext';
import { productsAPI, favoritesAPI, cartAPI } from '../services/api';
import { categories } from '../utils/constants';
import { sendBuyerConfirmation, sendSellerNotification } from '../services/emailService';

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
    const [sortOption, setSortOption] = useState("date-desc"); // date-desc = newest listings first (default)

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

        // Filter out sold products
        result = result.filter(product => product.status !== 'sold');

        if (searchTerm) {
            result = result.filter(product =>
                product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                product.description.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }

        if (selectedCategory !== 'All') {
            result = result.filter(product => product.category === selectedCategory);
        }

        // Sort products based on selected sort option
        result = [...result].sort((a, b) => {
            const getTime = (p) => {
                if (!p.createdAt) return 0;
                if (typeof p.createdAt === "number") return p.createdAt;
                if (p.createdAt.toMillis) return p.createdAt.toMillis();
                return new Date(p.createdAt).getTime();
            }

            const priceA = parseFloat(a.price) || 0;
            const priceB = parseFloat(b.price) || 0;

            switch (sortOption) {
                case "price-asc":
                    return priceA - priceB;
                case "price-desc":
                    return priceB - priceA;
                case "date-asc":
                    return getTime(a) - getTime(b);
                case "date-desc":
                default:
                    return getTime(b) - getTime(a);
            }
        });

        setFilteredProducts(result);   
    }, [searchTerm, selectedCategory, products, sortOption]);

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

        const alreadyInCart = cart.some(item => item.id === product.id);
        if(alreadyInCart) {
            alert('Item is already in your cart');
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

    // OLD VERSION Checkout with Firebase
    // const checkout = async () => {
    //     if (!user) return;

    //     try {
    //         await cartAPI.checkout(user.uid);
    //         setCart([]);
    //         alert('Checkout successful! Thank you for your purchase.');
    //     } catch (error) {
    //         console.error('Error during checkout:', error);
    //         alert('Error during checkout');
    //     }
    // };

    const checkout = async () => {
        if(!user){
            alert('Please login to checkout');
            return;
        }

        if(cart.length === 0) {
            alert('Your cart is empty');
            return;
        }

        try {
            console.log('Starting checkout process...');
            // Grouping items by seller
            const itemsBySeller = {};
            cart.forEach(item => {
                if(!itemsBySeller[item.sellerEmail]){
                    itemsBySeller[item.sellerEmail] = [];
                }
                itemsBySeller[item.sellerEmail].push(item);
            });
            console.log('Items grouped by seller:', itemsBySeller);
            // Create purchase records and send emails
            const emailPromises = [];
            const statusUpdatePromises = [];
            const purchasePromises = [];        // Array for purchase creation

            // Process each seller's items
            Object.entries(itemsBySeller).forEach(([sellerEmail, sellerItems]) => {
                // Send email to seller
                emailPromises.push(
                    sendSellerNotification(sellerEmail, sellerItems, user.email)
                );
                // Update status for each product
                sellerItems.forEach(item => {
                    statusUpdatePromises.push(
                        productsAPI.updateProductStatus(item.id, 'sold')
                    );

                    // Create purchase record for each item
                    const purchaseData = {
                        buyerId: user.uid,
                        buyerEmail: user.email,
                        buyerName: user.name || user.email.split('@')[0],
                        sellerEmail: sellerEmail,
                        sellerName: item.seller,
                        productId: item.id,
                        productTitle: item.title,
                        productPrice: item.price,
                        productCategory: item.category,
                        productImage: item.image,
                        purchaseDate: new Date().toISOString(),
                        status: 'completed',
                        quantity: 1
                    };
                    purchasePromises.push(
                        productsAPI.createPurchase(purchaseData)
                    );
                });
            });

            // Send confirmation to buyer
            const purchaseData = {
                buyerName: user.name || user.email.split('@')[0],
                buyerEmail: user.email,
                total: cart.reduce((sum, item) => sum + item.price, 0),
                date: new Date().toLocaleDateString(),
                items: cart
            };
            emailPromises.push(
                sendBuyerConfirmation(user.email, purchaseData)
            );

            // Wait for all emails and status updates
            await Promise.all([
                ...emailPromises,
                ...statusUpdatePromises,
                ...purchasePromises
            ]);

            // Clearing cart after successful checkout
            await cartAPI.checkout(user.uid);
            setCart([]);

            // Update local products state to remove sold items
            const soldProductIds = cart.map(item => item.id);
            setProducts(prev => prev.filter(product => !soldProductIds.includes(product.id)));

            alert('Checkout successful! Confirmation emails have been sent to you and the sellers.');
        } catch (error) {
            console.error('Error during checkout:', error);
            alert('Checkout failed. Please try again.');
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
        sortOption,
        setSortOption,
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