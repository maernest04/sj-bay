import emailjs from '@emailjs/browser';

emailjs.init(process.env)

// Initializing EmailJS with credentials from emailjs.com
const EMAILJS_CONFIG = {
    serviceId: process.env.REACT_APP_EMAILJS_SERVICE_ID,
    buyerTemplateId: process.env.REACT_APP_EMAILJS_BUYER_TEMPLATE_ID,           // Buyer template
    sellerTemplateId: process.env.REACT_APP_EMAILJS_SELLER_TEMPLATE_ID,         // Seller template
    publicKey: process.env.REACT_APP_EMAILJS_PUBLIC_KEY
};

// Send purchase confirmation to buyer
export const sendBuyerConfirmation = async (buyerEmail, purchaseData) => {
    try {
        const templateParams = {
            to_email: buyerEmail,
            buyer_name: purchaseData.buyerName,
            total_amount: purchaseData.total,
            purchase_date: purchaseData.date,
            items: purchaseData.items.map(item =>
                `${item.title} - $${item.price} (Seller: ${item.seller})`
            ).join('\n'), // Join multiple items with new lines (\n which is what is in between each item)
            message: 'Thank you for your purchase! Please contact the sellers to arrange payment (such as venmo, zelle, etc.) and pickup.'
        };

        await emailjs.send(
            EMAILJS_CONFIG.serviceId,
            EMAILJS_CONFIG.buyerTemplateId, // Use buyer template
            templateParams,
            EMAILJS_CONFIG.publicKey
        );

        console.log('Buyer confirmation email sent');
    } catch (error) {
        console.error('Error sending buyer email: ', error);
    }
};

// Send seller notification
export const sendSellerNotification = async (sellerEmail, sellerItems, buyerEmail) => {
    try {
        const templateParams = {
            to_email: sellerEmail,
            seller_name: sellerEmail.split('@')[0],
            buyer_email: buyerEmail,
            purchase_date: new Date().toLocaleDateString(),
            items: sellerItems.map(item =>
                `${item.title} - $${item.price}`
            ).join('\n'),
            total_amount: sellerItems.reduce((sum, item) => sum + item.price, 0),
            message: 'Your product(s) have been purchased! Please reach out to the buyer to exchange contact information and payment information (such as Venmo, Zelle, etc.).'
        };

        await emailjs.send(
            EMAILJS_CONFIG.serviceId,
            EMAILJS_CONFIG.sellerTemplateId,
            templateParams,
            EMAILJS_CONFIG.publicKey
        );

        console.log(`Seller notification sent to: ${sellerEmail}`);
    } catch (error) {
        console.error('Error sending seller email:', error);
    }
};