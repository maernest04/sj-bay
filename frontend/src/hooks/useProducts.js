import {useState, useEffect} from 'react';
import {apiService} from '../services/api';

// Custom hook to manage products
export const useProducts = () =>{
    // State variables
    // Products list state
    const [products, setProducts] = useState([]);
    // Loading state
    const [loading, setLoading] = useState(true);
    // Error state
    const [error, setError] = useState(null);

    // Fetch products on component mount
    useEffect(() => {
        const fetchProducts = async () => {
            try{
                setLoading(true);
                const data = await apiService.getProducts();
                setProducts(data);
            } catch (err) {
                setError(err.message);
            } finally {
                // Set loading to false after fetch attempt since loading is finished
                setLoading(false);
            }
        };

        fetchProducts();
    }, []);

    // Add a new product
    const addProduct = async (product) => {
        try {
            const newProduct = await apiService.createProduct(product);
            setProducts(prev => [...prev, newProduct]);
            return newProduct;
        } catch (err) {
            setError(err.message);
            throw err;
        }
    };

    // Update an existing product
    const updateProduct = async (id, updates) => {
        try {
            const updatedProduct = await apiService.updateProduct(id, updates);
            setProducts(prev => prev.map(p => p.id === id ? updatedProduct : p));
            return updatedProduct;
        } catch (err) {
            setError(err.message);
            throw err;
        }
    };

    // Delete a product
    const deleteProduct = async (id) => {
        try {
            await apiService.deleteProduct(id);
            setProducts(prev => prev.filter(p => p.id !== id));
        } catch (err) {
            setError(err.message);
            throw err;
        }
    };

    // Return state and action functions
    return {
        products,
        loading,
        error,
        addProduct,
        updateProduct,
        deleteProduct
    };
};