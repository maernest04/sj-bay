import React, { useState, useEffect } from 'react';
import { useApp } from '../../contexts/AppContext';
import { useAuth } from '../../contexts/AuthContext';
import { categories } from '../../utils/constants';
import '../../styles/components/ProductForm.css';

function ProductForm({ product, onSubmit, onCancel }) {
    const { user } = useAuth();
    const [title, setTitle] = useState('');
    const [price, setPrice] = useState('');
    const [category, setCategory] = useState(categories[1]);
    const [description, setDescription] = useState('');
    const [image, setImage] = useState('');
    const [errors, setErrors] = useState({});

    const MAX_DESCRIPTION_LENGTH = 200;

    useEffect(() => {
        if (product) {
            setTitle(product.title);
            setPrice(product.price.toString());
            setCategory(product.category);
            setDescription(product.description);
            setImage(product.image);
        }
    }, [product]);

    const validateForm = () => {
        const newErrors = {};

        if(!title.trim()) newErrors.title = 'Title is required';
        if(!price || parseFloat(price) <= 0) newErrors.price = 'Valid price is required';
        if(!description.trim()) newErrors.description = 'Description is required';
        if(description.length > MAX_DESCRIPTION_LENGTH) {
            newErrors.description = `Description must be less than ${MAX_DESCRIPTION_LENGTH} characters`
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleDescriptionChange = (e) => {
        const value = e.target.value;
        if(value.length <= MAX_DESCRIPTION_LENGTH){
            setDescription(value);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if(!validateForm()) return;

        const productData = {
            title: title.trim(),
            price: parseFloat(price),
            category,
            description: description.trim(),
            image: image || 'https://via.placeholder.com/200x200.png?text=Product+Image',
            seller: user.email,
            sellerEmail: user.email,
            contact: user.email
        };

        onSubmit(productData);
    };

    return (
        <div className="product-form-container">
            <h2>{product ? 'Edit Product' : 'Add New Product'}</h2>
            <form onSubmit={handleSubmit} className="product-form">
                <div className="form-group">
                    <label htmlFor="title">Product Title</label>
                    <input
                        type="text"
                        id="title"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        className={errors.title ? 'error' : ''}
                    />
                    {errors.title && <span className="error-text">{errors.title}</span>}
                </div>

                <div className="form-group">
                    <label htmlFor="price">Price ($)</label>
                    <input
                        type="number"
                        id="price"
                        value={price}
                        onChange={(e) => setPrice(e.target.value)}
                        min="0"
                        step="0.01"
                        className={errors.price ? 'error' : ''}
                    />
                    {errors.price && <span className="error-text">{errors.price}</span>}
                </div>

                <div className="form-group">
                    <label htmlFor="category">Category</label>
                    <select
                        id="category"
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                    >
                    {categories.filter(c => c !== 'All').map(cat => (
                        <option key={cat} value={cat}>{cat}</option>
                    ))}
                    </select>
                </div>

                <div className="form-group">
                    <label htmlFor="description">
                        Description ({description.length}/{MAX_DESCRIPTION_LENGTH} characters)
                    </label>
                    <textarea
                        id="description"
                        value={description}
                        onChange={handleDescriptionChange}
                        rows="4"
                        className={errors.description ? 'error' : ''}
                        placeholder={`Enter product description (max ${MAX_DESCRIPTION_LENGTH} characters)`}
                    />
                    <div className="character-count">
                        {description.length}/{MAX_DESCRIPTION_LENGTH}
                    </div>
                    {errors.description && <span className="error-text">{errors.description}</span>}
                </div>

                <div className="form-group">
                    <label htmlFor="image">Image URL (optional)</label>
                    <input
                        type="url"
                        id="image"
                        value={image}
                        onChange={(e) => setImage(e.target.value)}
                        placeholder="https://example.com/image.jpg"
                    />
                </div>

                <div className="form-actions">
                    {onCancel && (
                        <button type="button" onClick={onCancel} className="cancel-btn">
                            Cancel
                        </button>
                    )}
                    <button type="submit" className="submit-btn">
                        {product ? 'Update Product' : 'Add Product'}
                    </button>
                </div>
            </form>
        </div>
    );
}

export default ProductForm;