import React from "react";
import { useApp } from '../../contexts/AppContext';
import '../../styles/components/ProductFilters.css';

function ProductFilters() {
    const { searchTerm, setSearchTerm, selectedCategory, setSelectedCategory, categories, sortOrder, setSortOrder } = useApp();
    
    const toggleSort = () => {
        setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    }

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
            
            {/* Sort button for ascending and descending price */}
            </div>
            <button className ="sort-btn" onClick={toggleSort}>
                {sortOrder === "asc" ? "Price: Low -> High" : "Price: High -> Low"}
            </button>            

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
                    setSortOrder('asc');
                }}
                className="clear-filters-btn"
            >
                Clear Filters
            </button>
        </div>
    );
}

export default ProductFilters;