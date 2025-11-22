import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../../contexts/AppContext';
import { useAuth } from '../../contexts/AuthContext';
import { uploadImage } from '../../firebase/storage';
import { categories } from '../../utils/constants';
import '../../styles/components/ProductForm.css';

function ProductForm({ product, onSubmit, onCancel }) {
    const { user } = useAuth();
    const [title, setTitle] = useState('');
    const [price, setPrice] = useState('');
    const [category, setCategory] = useState(categories[1]);
    const [description, setDescription] = useState('');
    const [imageFile, setImageFile] = useState(null);
    const [imagePreview, setImagePreview] = useState('');
    const [errors, setErrors] = useState({});
    const [uploading, setUploading] = useState(false);
    const fileInputRef = useRef(null);

    const MAX_DESCRIPTION_LENGTH = 200;

    useEffect(() => {
        if (product) {
            setTitle(product.title);
            setPrice(product.price.toString());
            setCategory(product.category);
            setDescription(product.description);
            setImagePreview(product.image);
        }
    }, [product]);

    // Handle file selection for image
    const handleFileSelect = (e) => {
        const file = e.target.files[0];
        if (file) {
            // Validate file
            if(!file.type.startsWith('image/')) {
                setErrors(prev => ({ ...prev, image: 'Please select an image file' }));
                return;
            }

            // Validate file size (5MB limit)
            if (file.size > 5 * 1024 * 1024) {
                setErrors(prev => ({ ...prev, image: 'Image must be less than 5MB'}));
                return;
            }
            setImageFile(file);
            setErrors(prev => ({ ...prev, image: ''}));

            // Create preview
            const reader = new FileReader();
            reader.onload = (e) => {
                setImagePreview(e.target.result);
            };
            reader.readAsDataURL(file);
        }
    };

    // Handling Remove Image
    const handleRemoveImage = () => {
        setImageFile(null);
        setImagePreview('');
        // Reset File Input
        if(fileInputRef.current){
            fileInputRef.current.value = '';
        }
    }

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

    const handleSubmit = async (e) => {
        e.preventDefault();
        setUploading(true);

        if(!validateForm()) {
            setUploading(false);
            return;
        };

        try {
            let imageUrl = imagePreview;    // Use exisiting image if no new file

            // Upload new image if selected
            if (imageFile) {
                imageUrl = await uploadImage(imageFile, user.uid);
            }

            const productData = {
                title: title.trim(),
                price: parseFloat(price),
                category,
                description: description.trim(),
                image: imageUrl,
                seller: user.email,
                sellerEmail: user.email,
                contact: user.email
            };
            await onSubmit(productData);
        } catch (error) {
            console.error('Error submitting product:', error);
            setErrors(prev => ({ ...prev, submit: 'Failed to create product. Please try again'}));
        } finally {
            setUploading(false);
        }
    };

    const triggerFileInput = () => {
        fileInputRef.current?.click();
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
                    <label>Product Image</label>
                    <input
                        type="file"
                        ref={fileInputRef}
                        onChange={handleFileSelect}
                        accept="image/*"
                        style={{display: 'none' }}
                    />

                    {imagePreview && (
                        <div className="image-preview-container">
                            <img src={imagePreview} alt="Preview" className="image-preview" />
                            <button
                                type="button"
                                className="remove-image-btn"
                                onClick={handleRemoveImage}
                                aria-label="Remove image"
                            >
                                ×
                            </button>
                        </div>
                    )}

                    <button
                        type="button"
                        onClick={triggerFileInput}
                        className="image-upload-btn"
                    >
                        {imagePreview ? 'Change Image' : 'Select Image'}
                    </button>

                    {errors.image && <span className="error-text">{errors.image}</span>}
                </div>

                <div className="form-actions">
                    {onCancel && (
                        <button
                            type="button"
                            onClick={onCancel}
                            className="product-form-cancel-btn"
                            disabled={uploading}
                        >
                            Cancel
                        </button>
                    )}
                    <button
                        type="submit"
                        className="product-form-submit-btn"
                        disabled={uploading}
                    >
                        {uploading ? 'Uploading...' : (product ? 'Update Product' : 'Add Product')}
                    </button>
                </div>
                {errors.submit && <span className="error-text">{errors.submit}</span>}
            </form>
        </div>
    );
}

export default ProductForm;