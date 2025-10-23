// Managing application datat such as products, favorites, cart, and fileters

import React, {createContext, useState, useContext, useEffect} from 'react';
import {initialProducts, categories} from '../utils/constants'; // Import initial products and categories

const AppContext = createContext();

// Custom hook to use the AppContext
export function useApp(){
    return useContext(AppContext);
}

// AppProvider component to wrap the application and provide context values
export function AppProvider({children}){
    // State variables
    const [products, setProducts] = useState([]);
    const [filteredProducts, setFilteredProducts] = useState([]);
    const [favorites, setFavorites] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All'); // Default to 'All' categories
    const [cart, setCart] = useState([]);

    // Load initial data from localStorage or use default initial products
    useEffect(() => {
        // Check localStorage for saved data
        const savedProducts = localStorage.getItem('sj-bay-products');
        const savedFavorites = localStorage.getItem('sj-bay-favorites');
        const savedCart = localStorage.getItem('sj-bay-cart');

        // Check if there is any saved data and load it, otherwise use initial data
        if(savedProducts){
            setProducts(JSON.parse(savedProducts));
            setFilteredProducts(JSON.parse(savedProducts));
        }else{
            setProducts(initialProducts);
            setFilteredProducts(initialProducts);
            localStorage.setItem('sj-bay-products', JSON.stringify(initialProducts));
        }

        // Load favorites if available
        if(savedFavorites){
            setFavorites(JSON.parse(savedFavorites));
        }

        // Load cart if available
        if(savedCart){
            setCart(JSON.parse(savedCart));
        }
    }, []); // Empty dependency array ensures this runs only once on mount

    // Update filtered products when search term or category changes
    useEffect(() => {
        let result = products;
        if(searchTerm){
            // Filter products by search term in title or description, using .toLowerCase() for case insensitive matching
            result = result.filter(product =>
                product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                product.description.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }

        // If the selected caregory is not 'All', filter by category
        if(selectedCategory !== 'All'){
            result = result.filter(product => product.category === selectedCategory);
        }

        setFilteredProducts(result);
    }, [searchTerm, selectedCategory, products]); // Re-run when searchTerm, selectedCategory, or products change

    // Save to localStorage when products, favorites, or cart change
    useEffect(() => {
        if(products.length > 0){
            localStorage.setItem('sj-bay-products', JSON.stringify(products));
        }
    }, [products]); // Only save if products array is not empty

    // Save favorites to localStorage when they change
    useEffect(() => {
        localStorage.setItem('sj-bay-favorites', JSON.stringify(favorites));
    }, [favorites]);

    // Save cart to localStorage when it changes
    useEffect(() => {
        localStorage.setItem('sj-bay-cart', JSON.stringify(cart));
    }, [cart]);

    // Function to toggle favorite status of a product
    const toggleFavorite = (productId) => {
        if(favorites.includes(productId)){
            setFavorites(favorites.filter(id => id !== productId)); // Remove from favorites
        }else{
            setFavorites([...favorites, productId]); // Add to favorites
        }
    };

    // Function to add a new product
    const addProduct = (product) => {
        // Assign a new ID and posted date to the product
        const newProduct = {
            ...product, // Spread the product details
            id: products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1, // Generate new ID
            postedDate: new Date().toISOString().split('T')[0] // Current date in YYYY-MM-DD format
        };
        // Add the new product to the beginning of the products array
        const updatedProducts = [newProduct, ...products];
        setProducts(updatedProducts);
        // Return the new product with ID and date
        return newProduct;
    };

    // Function to edit an existing product
    const editProduct = (productID, updatedProduct) => {
        // Update the product in the products array
        const updatedProducts = products.map(product =>
            product.id === productID ? {...product, ...updatedProduct} : product
        );
        setProducts(updatedProducts);
    };

    // Function to remove a product
    const removeProduct = (productId) => {
        const updatedProducts = products.filter(product => product.id !== productId); // Remove the product
        setProducts(updatedProducts);
        // Also remove from favorites list if it was favorited
        setFavorites(favorites.filter(id => id !== productId));
        // Also remove from cart if it was in the cart
        setCart(cart.filter(item => item.id !== productId));
    };

    // Function to add a product to the cart
    const addToCart = (product) => {
        setCart([...cart, product]); // Add the product to the cart
    };

    // Function to remove a product from the cart
    const removeFromCart = (productId) => {
        setCart(cart.filter(item => item.id !== productId)); // Remove the product from the cart
    };

    // Function to handle the checkout process (temporary implementation)
    const checkout = () =>{
        setCart([]);
        alert('Checkout successful. Thank you for your purchase!'); // Temparary alert for demo
    };

    // Context value to be provided to consuming components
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
        toggleFavorite,
        addProduct,
        editProduct,
        removeProduct,
        addToCart,
        removeFromCart,
        checkout
    };

    // Provide the context to child components
    return (
        <AppContext.Provider value={value}>
            {children}
        </AppContext.Provider>
    );
}
