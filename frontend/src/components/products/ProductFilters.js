import React from "react";
import { useApp } from '../../contexts/AppContext';
import '../../styles/components/ProductFilters.css';

function ProductFilters() {
    const { searchTerm, setSearchTerm, selectedCategory, setSelectedCategory, categories } = useApp();

    return (
        <div className="product-filters">
            <div className="search-filter">
                <input
                    type="text"
                    placeholder="Search products..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="search-input"
                />
            </div>

            <div className="category-filter">
                <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                >
                    {categories.map(category => (
                        <option key={category} value={category}>{category}</option>
                    ))}
                </select>
            </div>

            <button
                onClick={() => {
                    setSearchTerm('');
                    setSelectedCategory('All');
                }}
                className="clear-filters-btn"
            >
                Clear Filters
            </button>
        </div>
    );
}

export default ProductFilters;