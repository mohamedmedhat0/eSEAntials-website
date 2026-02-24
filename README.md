# eSEAntials E-Commerce Website

A modern, responsive e-commerce website for summer bags and floating trays, built with vanilla HTML, CSS, and JavaScript.

## Features

- 🏖️ Beach/summer themed design
- 📱 Fully responsive (mobile, tablet, desktop)
- 🛒 Shopping cart with localStorage persistence
- 🔍 Product search functionality
- 📦 Category filtering
- ✅ Form validation and input sanitization
- 🖼️ Image modal for enlarged product views
- 📧 Order confirmation system

## Project Structure

```
eseantials-website/
├── index.html              # Homepage
├── products.html           # Products catalog page
├── cart.html              # Shopping cart page
├── checkout.html          # Checkout form page
├── success.html           # Order confirmation page
├── about.html             # About us page
├── css/
│   └── main.css           # All styles
├── js/
│   ├── products.js        # Product data and helpers
│   ├── cart.js            # Cart management
│   ├── cart-page.js       # Cart page display
│   ├── catalog.js         # Product display functions
│   ├── checkout.js        # Checkout functionality
│   ├── success.js         # Order confirmation
│   ├── search.js          # Search functionality
│   └── main.js            # Common utilities
└── images/                # Product images (placeholder URLs used)
```

## Getting Started

### Local Development

1. Clone or download this repository
2. Open `index.html` in a web browser
3. No build process or dependencies required!

### Using a Local Server (Recommended)

For better development experience, use a local server:

**Option 1: Python**
```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```

**Option 2: Node.js (http-server)**
```bash
npx http-server -p 8000
```

**Option 3: VS Code Live Server**
- Install "Live Server" extension
- Right-click `index.html` and select "Open with Live Server"

Then visit: `http://localhost:8000`

## Deployment to Google Cloud Storage

### Prerequisites

- Google Cloud account
- Google Cloud SDK installed
- Domain: eSEAntials.com

### Step 1: Create a Storage Bucket

```bash
# Set your project ID
gcloud config set project YOUR_PROJECT_ID

# Create bucket (bucket name must match your domain)
gsutil mb gs://www.eseantials.com

# Make bucket publicly readable
gsutil iam ch allUsers:objectViewer gs://www.eseantials.com
```

### Step 2: Configure Static Website Hosting

```bash
# Set index and error pages
gsutil web set -m index.html -e 404.html gs://www.eseantials.com
```

### Step 3: Upload Files

```bash
# Upload all files
gsutil -m cp -r * gs://www.eseantials.com

# Set correct MIME types
gsutil -m setmeta -h "Content-Type:text/html" gs://www.eseantials.com/*.html
gsutil -m setmeta -h "Content-Type:text/css" gs://www.eseantials.com/css/*.css
gsutil -m setmeta -h "Content-Type:application/javascript" gs://www.eseantials.com/js/*.js
```

### Step 4: Configure Domain

1. Go to Google Cloud Console > Cloud Storage > Browser
2. Click on your bucket
3. Go to "Settings" tab
4. Click "Add domain" and follow verification steps
5. Update your domain's DNS records:
   - Add CNAME record: `www` → `c.storage.googleapis.com`
   - Add A records for root domain pointing to Google's IPs

### Step 5: Enable HTTPS (Optional but Recommended)

Use Google Cloud Load Balancer with managed SSL certificate:

1. Create a load balancer
2. Add your bucket as backend
3. Create a managed SSL certificate for your domain
4. Update DNS to point to load balancer IP

## Configuration

### Environment Variables (for future integrations)

Create a `js/config.js` file for API keys:

```javascript
const CONFIG = {
    STRIPE_PUBLIC_KEY: 'pk_test_your_key_here',
    EMAILJS_SERVICE_ID: 'your_service_id',
    EMAILJS_TEMPLATE_ID: 'your_template_id',
    EMAILJS_USER_ID: 'your_user_id'
};
```

**Note:** For production, never commit API keys to version control!

### Stripe Integration (Optional)

To enable real payment processing:

1. Sign up at [stripe.com](https://stripe.com)
2. Get your publishable key
3. Update `js/checkout.js` to use Stripe Checkout API
4. Replace the simulated checkout with real Stripe integration

### Email Notifications (Optional)

To enable email confirmations:

1. Sign up at [EmailJS](https://www.emailjs.com/) or [Formspree](https://formspree.io/)
2. Configure email template
3. Update `js/success.js` with your credentials
4. Uncomment the email sending code

## Product Management

Products are defined in `js/products.js`. To add/edit products:

1. Open `js/products.js`
2. Add/modify product objects in the `products` array
3. Each product needs:
   - `id`: Unique identifier
   - `name`: Product name
   - `description`: Product description
   - `price`: Price in USD
   - `features`: Array of feature strings
   - `imageUrls`: Array of image URLs
   - `category`: 'floating-tray', 'summer-bag', or 'accessories'
   - `stockQuantity`: Number in stock
   - `isActive`: true/false
   - `isFeatured`: true/false (for homepage)

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance

- Lazy loading for images
- Debounced search
- LocalStorage for cart persistence
- Minimal JavaScript dependencies
- Optimized CSS with CSS variables

## Security

- Input sanitization to prevent XSS
- Form validation (client-side)
- No sensitive data stored in localStorage
- HTTPS recommended for production

## Future Enhancements

- [ ] Real Stripe payment integration
- [ ] Email notification service integration
- [ ] Admin dashboard for product management
- [ ] User accounts and order history
- [ ] Product reviews and ratings
- [ ] Wishlist functionality
- [ ] Multi-currency support
- [ ] Inventory management system
- [ ] Analytics integration

## License

Copyright © 2026 eSEAntials.com - All rights reserved

## Support

For questions or issues, contact: support@eseantials.com
