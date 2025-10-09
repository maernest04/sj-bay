// Helper functions such as formating

// Format price with currency symbol
export const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD'
    }).format(price);
};

// Format date to a readable format
export const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
};

// Truncating text to a specified length
export const truncateText = (text, maxLength) => {
    if(text.length <= maxLength) return text;
    return text.substr(0, maxLength) + '...';
};

// Valid email format checker
export const isValidEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.text(email);
};

// Validate SJSU Email
export const isValidSJSUEmail = (email) => {
    return isValidEmail(email) && email.endsWith('@sjsu.edu');
};

// Generating Unique ID
export const generateID = () => {
    return Date.now().toString(36) + Math.random().toString(36).substr(2, 5);
};