// Configuration Template
// Copy this file to config.js and add your API keys
// DO NOT commit config.js with real keys to version control!

const CONFIG = {
    // Stripe Configuration
    // Get your keys from: https://dashboard.stripe.com/apikeys
    STRIPE_PUBLISHABLE_KEY: 'pk_test_your_stripe_key_here',
    
    // EmailJS Configuration
    // Get your credentials from: https://dashboard.emailjs.com/
    EMAILJS_SERVICE_ID: 'your_service_id',
    EMAILJS_TEMPLATE_ID: 'your_template_id',
    EMAILJS_PUBLIC_KEY: 'your_public_key',
    
    // Google Analytics (optional)
    GA_MEASUREMENT_ID: 'G-XXXXXXXXXX',
    
    // Site Configuration
    SITE_URL: 'https://www.eseantials.com',
    SUPPORT_EMAIL: 'support@eseantials.com',
    CONTACT_EMAIL: 'hello@eseantials.com',
    
    // Feature Flags
    ENABLE_STRIPE: false,  // Set to true when Stripe is configured
    ENABLE_EMAIL: false,   // Set to true when EmailJS is configured
    ENABLE_ANALYTICS: false // Set to true when GA is configured
};

// Make config available globally
if (typeof window !== 'undefined') {
    window.CONFIG = CONFIG;
}
