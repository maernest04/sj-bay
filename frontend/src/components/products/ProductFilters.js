import React from "react";
import { useApp } from '../../contexts/AppContext';
import '../../styles/components/ProductFilters.css';

function ProductFilters() {
    const { searchTerm, setSearchTerm, selectedCategory, setSelectedCategory, categories, sortOption, setSortOption } = useApp();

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

            {/* Sort filter dropdown */}
            <div className="sort-filter">
                <select
                    value={sortOption}
                    onChange={(e) => setSortOption(e.target.value)}
                >
                    <option value="date-desc">Newest Listings</option>
                    <option value="date-asc">Oldest Listings</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                </select>
            </div>

            {/* Category filter dropdown */}
            <div className="category-filter">
                <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                >
                    {categories.map((category) => (
                        <option key={category} value={category}>
                            {category}
                        </option>
                    ))}
                </select>
            </div>

            {/* Clear filters button */}
            <button
                onClick={() => {
                    setSearchTerm('');
                    setSelectedCategory('All');
                    setSortOption('date-desc');
                }}
                className="clear-filters-btn"
            >
                Clear Filters
            </button>
        </div>
    );
}

export default ProductFilters;