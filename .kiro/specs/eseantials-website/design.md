# Design Document: eSEAntials E-Commerce Website

## Overview

The eSEAntials website is a modern, responsive e-commerce platform built for rapid V1 deployment. The architecture prioritizes simplicity, quick time-to-market, and essential e-commerce functionality while maintaining scalability for future enhancements.

### Technology Stack

**Frontend:**
- React with TypeScript for type safety and component reusability
- Next.js for server-side rendering, routing, and optimized performance
- Tailwind CSS for rapid UI development with a beach/summer aesthetic
- React Context API for state management (cart, user session)

**Backend & Services:**
- Next.js API routes for backend logic (serverless functions)
- Stripe for payment processing (PCI-compliant, no card storage needed)
- SendGrid or Resend for transactional emails
- Vercel for hosting and deployment (optimized for Next.js)

**Data Storage:**
- Vercel Postgres or Supabase for product catalog, orders, and inventory
- Local Storage for cart persistence (client-side)

**Rationale:** This stack enables rapid deployment with minimal infrastructure management, built-in security, and excellent performance. Next.js + Vercel provides a production-ready platform with automatic scaling, while Stripe handles payment security compliance.

## Architecture

### System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                        Client Browser                        │
│  ┌────────────┐  ┌──────────┐  ┌─────────────────────────┐ │
│  │   React    │  │  Local   │  │   Tailwind CSS          │ │
│  │ Components │  │  Storage │  │   (Styling)             │ │
│  └────────────┘  └──────────┘  └─────────────────────────┘ │
└───────────────────────────┬─────────────────────────────────┘
                            │ HTTPS
┌───────────────────────────┴─────────────────────────────────┐
│                    Next.js Application                       │
│  ┌──────────────────────────────────────────────────────┐  │
│  │              Pages & API Routes                       │  │
│  │  • Product Pages    • Cart API                        │  │
│  │  • Checkout Flow    • Order API                       │  │
│  │  • Admin Dashboard  • Payment API                     │  │
│  └──────────────────────────────────────────────────────┘  │
└───────────┬──────────────────┬──────────────┬──────────────┘
            │                  │              │
    ┌───────┴────────┐  ┌─────┴──────┐  ┌───┴──────────┐
    │   PostgreSQL   │  │   Stripe   │  │   SendGrid   │
    │   (Products,   │  │  (Payment  │  │    (Email    │
    │   Orders,      │  │ Processing)│  │  Delivery)   │
    │   Inventory)   │  │            │  │              │
    └────────────────┘  └────────────┘  └──────────────┘
```

### Deployment Architecture

- **Hosting:** Vercel (automatic CI/CD from Git repository)
- **Domain:** eSEAntials.com (configured via Vercel DNS)
- **SSL/TLS:** Automatic via Vercel
- **CDN:** Vercel Edge Network for global content delivery
- **Environment Variables:** Stored securely in Vercel dashboard

## Components and Interfaces

### Frontend Components

#### 1. Product Display Components

**ProductCard Component**
```typescript
interface ProductCardProps {
  product: Product;
  onAddToCart: (productId: string) => void;
}

// Displays product image, name, price, stock status
// Handles "Add to Cart" button with stock validation
```

**ProductDetail Component**
```typescript
interface ProductDetailProps {
  product: Product;
  onAddToCart: (productId: string, quantity: number) => void;
}

// Displays full product information with image gallery
// Shows features list (phone holder, speaker space, cup holders)
// Quantity selector and add to cart functionality
```

**ProductGallery Component**
```typescript
interface ProductGalleryProps {
  images: string[];
  productName: string;
}

// Image carousel with thumbnail navigation
// Click to enlarge functionality
// Responsive image loading
```

#### 2. Shopping Cart Components

**CartSidebar Component**
```typescript
interface CartItem {
  productId: string;
  name: string;
  price: number;
  quantity: number;
  imageUrl: string;
}

interface CartSidebarProps {
  items: CartItem[];
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemoveItem: (productId: string) => void;
  onCheckout: () => void;
}

// Slide-out cart panel
// Real-time total calculation
// Persists to localStorage
```

#### 3. Checkout Components

**CheckoutForm Component**
```typescript
interface ShippingInfo {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  postalCode: string;
  country: string;
}

interface CheckoutFormProps {
  onSubmit: (shippingInfo: ShippingInfo) => void;
}

// Multi-step form: Shipping → Payment → Review
// Form validation with error messages
// Integration with Stripe Elements for payment
```

**OrderConfirmation Component**
```typescript
interface OrderConfirmationProps {
  orderNumber: string;
  items: CartItem[];
  shippingInfo: ShippingInfo;
  total: number;
  estimatedDelivery: string;
}

// Displays order summary
// Shows order number prominently
// Email confirmation notice
```

#### 4. Admin Components

**AdminProductForm Component**
```typescript
interface ProductFormData {
  name: string;
  description: string;
  price: number;
  features: string[];
  images: File[];
  stockQuantity: number;
  category: string;
}

// Product creation and editing form
// Image upload with preview
// Feature list management
```

**AdminDashboard Component**
```typescript
// Product list with edit/delete actions
// Order management view
// Inventory status overview
```

### Backend API Routes

#### Product APIs

**GET /api/products**
```typescript
// Returns all products with stock status
Response: {
  products: Product[];
}
```

**GET /api/products/[id]**
```typescript
// Returns single product details
Response: {
  product: Product;
}
```

**POST /api/products** (Admin only)
```typescript
Request: {
  name: string;
  description: string;
  price: number;
  features: string[];
  imageUrls: string[];
  stockQuantity: number;
  category: string;
}

Response: {
  product: Product;
}
```

**PUT /api/products/[id]** (Admin only)
```typescript
// Updates product information
// Same request structure as POST
```

**DELETE /api/products/[id]** (Admin only)
```typescript
// Soft deletes product (sets active: false)
```

#### Order APIs

**POST /api/orders**
```typescript
Request: {
  items: CartItem[];
  shippingInfo: ShippingInfo;
  paymentIntentId: string; // From Stripe
}

Response: {
  orderNumber: string;
  orderId: string;
  estimatedDelivery: string;
}

// Creates order record
// Decrements inventory
// Triggers confirmation email
```

**GET /api/orders/[orderNumber]**
```typescript
// Returns order details for confirmation page
Response: {
  order: Order;
}
```

#### Payment APIs

**POST /api/payment/create-intent**
```typescript
Request: {
  amount: number;
  currency: string;
}

Response: {
  clientSecret: string;
  paymentIntentId: string;
}

// Creates Stripe PaymentIntent
// Returns client secret for frontend
```

**POST /api/payment/confirm**
```typescript
Request: {
  paymentIntentId: string;
}

Response: {
  status: 'succeeded' | 'failed';
  error?: string;
}

// Confirms payment status
// Called after Stripe frontend confirmation
```

#### Admin Authentication API

**POST /api/admin/login**
```typescript
Request: {
  username: string;
  password: string;
}

Response: {
  token: string;
  expiresAt: number;
}

// Simple JWT-based authentication for V1
// Validates credentials against environment variables
```

### State Management

**CartContext**
```typescript
interface CartContextType {
  items: CartItem[];
  addItem: (product: Product, quantity: number) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  removeItem: (productId: string) => void;
  clearCart: () => void;
  totalItems: number;
  totalPrice: number;
}

// Global cart state using React Context
// Syncs with localStorage on every change
// Loads from localStorage on app initialization
```

## Data Models

### Product Model

```typescript
interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  currency: string; // Default: 'USD'
  features: string[]; // e.g., ['Phone holder', 'Speaker space', 'Cup holders']
  imageUrls: string[];
  category: string; // e.g., 'floating-tray', 'summer-bag'
  stockQuantity: number;
  isActive: boolean;
  isFeatured: boolean; // For homepage display
  createdAt: Date;
  updatedAt: Date;
}
```

**Database Schema (PostgreSQL):**
```sql
CREATE TABLE products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  price DECIMAL(10, 2) NOT NULL,
  currency VARCHAR(3) DEFAULT 'USD',
  features JSONB, -- Array of feature strings
  image_urls JSONB, -- Array of image URLs
  category VARCHAR(100) NOT NULL,
  stock_quantity INTEGER NOT NULL DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  is_featured BOOLEAN DEFAULT false,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_products_category ON products(category);
CREATE INDEX idx_products_active ON products(is_active);
```

### Order Model

```typescript
interface Order {
  id: string;
  orderNumber: string; // Human-readable: e.g., 'ESE-2024-0001'
  items: OrderItem[];
  shippingInfo: ShippingInfo;
  subtotal: number;
  shippingCost: number;
  tax: number;
  total: number;
  currency: string;
  paymentIntentId: string; // Stripe reference
  paymentStatus: 'pending' | 'succeeded' | 'failed';
  orderStatus: 'processing' | 'shipped' | 'delivered' | 'cancelled';
  estimatedDelivery: Date;
  createdAt: Date;
  updatedAt: Date;
}

interface OrderItem {
  productId: string;
  productName: string;
  price: number;
  quantity: number;
  imageUrl: string;
}
```

**Database Schema (PostgreSQL):**
```sql
CREATE TABLE orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_number VARCHAR(50) UNIQUE NOT NULL,
  items JSONB NOT NULL, -- Array of OrderItem objects
  shipping_info JSONB NOT NULL, -- ShippingInfo object
  subtotal DECIMAL(10, 2) NOT NULL,
  shipping_cost DECIMAL(10, 2) DEFAULT 0,
  tax DECIMAL(10, 2) DEFAULT 0,
  total DECIMAL(10, 2) NOT NULL,
  currency VARCHAR(3) DEFAULT 'USD',
  payment_intent_id VARCHAR(255) NOT NULL,
  payment_status VARCHAR(20) DEFAULT 'pending',
  order_status VARCHAR(20) DEFAULT 'processing',
  estimated_delivery DATE,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_orders_number ON orders(order_number);
CREATE INDEX idx_orders_payment_intent ON orders(payment_intent_id);
CREATE INDEX idx_orders_created ON orders(created_at DESC);
```

### Inventory Tracking

```typescript
interface InventoryTransaction {
  id: string;
  productId: string;
  orderId?: string;
  quantityChange: number; // Negative for sales, positive for restocks
  reason: 'sale' | 'restock' | 'adjustment';
  createdAt: Date;
}
```

**Database Schema (PostgreSQL):**
```sql
CREATE TABLE inventory_transactions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id UUID REFERENCES products(id),
  order_id UUID REFERENCES orders(id),
  quantity_change INTEGER NOT NULL,
  reason VARCHAR(50) NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_inventory_product ON inventory_transactions(product_id);
```

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system—essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*


### Product Display and Catalog Properties

**Property 1: Product display completeness**
*For any* product, when rendered for display, the output should contain the product name, description, price, and at least one image URL.
**Validates: Requirements 1.2**

**Property 2: Category filtering completeness**
*For any* product category, querying products by that category should return all and only products that have that category assigned.
**Validates: Requirements 1.4**

### Shopping Cart Properties

**Property 3: Cart addition**
*For any* product and cart state, adding the product to the cart should result in the cart containing that product with the specified quantity.
**Validates: Requirements 2.1**

**Property 4: Cart display completeness**
*For any* cart with items, the cart display should include all products with their quantities and prices.
**Validates: Requirements 2.2**

**Property 5: Cart total calculation**
*For any* cart state, the total price should equal the sum of (quantity × price) for all items in the cart.
**Validates: Requirements 2.3**

**Property 6: Cart item removal**
*For any* cart containing a product, removing that product should result in a cart that no longer contains that product.
**Validates: Requirements 2.4**

**Property 7: Cart persistence round-trip**
*For any* cart state, saving to localStorage then loading from localStorage should produce an equivalent cart with the same items and quantities.
**Validates: Requirements 2.6**

### Checkout and Payment Properties

**Property 8: Order creation from successful payment**
*For any* successful payment with cart items and shipping information, an order should be created with a unique order number and timestamp.
**Validates: Requirements 3.4**

**Property 9: Email notification on order creation**
*For any* created order, an email should be sent to the customer's email address containing the order number and order details.
**Validates: Requirements 3.5, 4.2**

**Property 10: Form validation**
*For any* checkout form submission, if any required field (name, email, phone, address, city, postal code, country) is missing or invalid, the submission should be rejected with an error message.
**Validates: Requirements 3.7**

### Order Confirmation Properties

**Property 11: Order confirmation completeness**
*For any* created order, the confirmation page should display the order number, all purchased products with quantities and prices, shipping address, and total amount.
**Validates: Requirements 4.1**

**Property 12: Order number uniqueness**
*For any* set of orders, all order numbers should be unique (no two orders should have the same order number).
**Validates: Requirements 4.3**

### Inventory Management Properties

**Property 13: Out-of-stock product handling**
*For any* product with stockQuantity = 0, the product display should show "Out of Stock" status and the "Add to Cart" button should be disabled.
**Validates: Requirements 6.1**

**Property 14: Stock availability validation**
*For any* attempt to add a product to cart, if the product's stockQuantity is 0, the addition should be prevented and an error should be returned.
**Validates: Requirements 6.2**

**Property 15: Inventory decrement on order completion**
*For any* completed order, each product's stockQuantity should decrease by the quantity ordered.
**Validates: Requirements 6.3**

**Property 16: Stock status display**
*For any* product, the displayed stock status should be "Out of Stock" if stockQuantity = 0, "Low Stock" if stockQuantity ≤ 5, and "In Stock" if stockQuantity > 5.
**Validates: Requirements 6.4**

### Admin Product Management Properties

**Property 17: Product creation round-trip**
*For any* valid product data, creating a product then retrieving it by ID should return a product with all the same field values (name, description, price, features, images, stock quantity).
**Validates: Requirements 7.1**

**Property 18: Product update persistence**
*For any* existing product and valid update data, updating the product then retrieving it should return the product with the updated field values.
**Validates: Requirements 7.2**

**Property 19: Product soft deletion**
*For any* active product, when an admin deletes it, the product should have isActive = false and should not appear in customer-facing product queries.
**Validates: Requirements 7.3**

**Property 20: Admin authentication requirement**
*For any* product management operation (create, update, delete), if the request does not include a valid admin authentication token, the operation should be rejected with a 401 Unauthorized error.
**Validates: Requirements 7.5**

### Security Properties

**Property 21: Input sanitization**
*For any* user input containing potentially malicious content (e.g., script tags, SQL injection patterns), the input should be sanitized or rejected before being stored or displayed.
**Validates: Requirements 10.4**

### Search Properties

**Property 22: Search result matching**
*For any* search query string, all returned products should have the query string as a substring (case-insensitive) in either their name or description.
**Validates: Requirements 12.2**

## Error Handling

### Client-Side Error Handling

**Form Validation Errors:**
- Display inline error messages next to invalid fields
- Prevent form submission until all validations pass
- Show clear, user-friendly error messages (e.g., "Email address is required")

**Network Errors:**
- Display toast notifications for API failures
- Provide retry buttons for failed operations
- Show loading states during async operations
- Implement timeout handling (30 seconds for API calls)

**Cart Errors:**
- Handle out-of-stock scenarios gracefully
- Show error if product is no longer available
- Prevent checkout if cart contains unavailable items

### Server-Side Error Handling

**API Error Responses:**
```typescript
interface ErrorResponse {
  error: string;
  message: string;
  statusCode: number;
  details?: any;
}
```

**Error Categories:**

1. **Validation Errors (400):**
   - Missing required fields
   - Invalid data formats
   - Business rule violations (e.g., negative quantities)

2. **Authentication Errors (401):**
   - Missing or invalid admin token
   - Expired session

3. **Authorization Errors (403):**
   - Insufficient permissions for operation

4. **Not Found Errors (404):**
   - Product not found
   - Order not found

5. **Conflict Errors (409):**
   - Duplicate order number
   - Insufficient stock

6. **Payment Errors (402):**
   - Payment declined
   - Invalid payment method
   - Stripe API errors

7. **Server Errors (500):**
   - Database connection failures
   - Email service failures
   - Unexpected exceptions

**Error Logging:**
- Log all server errors to console (development) or logging service (production)
- Include request context (user ID, endpoint, timestamp)
- Sanitize sensitive data (passwords, payment info) from logs

**Graceful Degradation:**
- If email service fails, still create order and log error for manual follow-up
- If inventory check fails, allow order but flag for manual verification
- Cache product data to handle database outages

### Payment Error Handling

**Stripe Integration Errors:**
- Handle card declined scenarios with clear messaging
- Provide specific error messages from Stripe (insufficient funds, expired card, etc.)
- Implement idempotency keys to prevent duplicate charges
- Handle network timeouts during payment processing
- Allow customers to retry with different payment methods

**Order Creation Failures:**
- If order creation fails after successful payment, log critical error and alert admin
- Store payment intent ID for manual reconciliation
- Implement transaction rollback where possible

## Testing Strategy

### Unit Testing

**Framework:** Jest with React Testing Library for frontend, Jest for backend

**Unit Test Focus:**
- Individual component rendering and behavior
- Form validation logic
- Utility functions (price formatting, date formatting, order number generation)
- API route handlers (mocked database calls)
- Error handling edge cases
- Authentication and authorization logic

**Example Unit Tests:**
- Test that ProductCard renders with correct product information
- Test that empty cart shows "no items" message
- Test that invalid email format is rejected in checkout form
- Test that order number generation follows correct format (ESE-YYYY-NNNN)
- Test that unauthenticated admin requests return 401

### Property-Based Testing

**Framework:** fast-check (JavaScript/TypeScript property-based testing library)

**Configuration:**
- Minimum 100 iterations per property test
- Each test tagged with: `Feature: eseantials-website, Property N: [property description]`

**Property Test Implementation:**

Each correctness property listed above should be implemented as a property-based test. The tests will:
- Generate random valid inputs (products, carts, orders, etc.)
- Execute the operation under test
- Verify the property holds for all generated inputs

**Example Property Tests:**

```typescript
// Property 5: Cart total calculation
test('Feature: eseantials-website, Property 5: Cart total equals sum of item prices', () => {
  fc.assert(
    fc.property(
      fc.array(cartItemArbitrary, { minLength: 1, maxLength: 10 }),
      (items) => {
        const cart = { items };
        const expectedTotal = items.reduce((sum, item) => 
          sum + (item.price * item.quantity), 0
        );
        expect(calculateCartTotal(cart)).toBe(expectedTotal);
      }
    ),
    { numRuns: 100 }
  );
});

// Property 12: Order number uniqueness
test('Feature: eseantials-website, Property 12: All order numbers are unique', () => {
  fc.assert(
    fc.property(
      fc.array(orderArbitrary, { minLength: 2, maxLength: 50 }),
      (orders) => {
        const orderNumbers = orders.map(o => o.orderNumber);
        const uniqueNumbers = new Set(orderNumbers);
        expect(uniqueNumbers.size).toBe(orderNumbers.length);
      }
    ),
    { numRuns: 100 }
  );
});

// Property 7: Cart persistence round-trip
test('Feature: eseantials-website, Property 7: Cart localStorage round-trip', () => {
  fc.assert(
    fc.property(
      fc.array(cartItemArbitrary, { minLength: 0, maxLength: 10 }),
      (items) => {
        const originalCart = { items };
        saveCartToLocalStorage(originalCart);
        const loadedCart = loadCartFromLocalStorage();
        expect(loadedCart).toEqual(originalCart);
      }
    ),
    { numRuns: 100 }
  );
});
```

**Arbitrary Generators:**
Create generators for domain objects:
- `productArbitrary`: Generates random valid products
- `cartItemArbitrary`: Generates random cart items
- `orderArbitrary`: Generates random orders
- `shippingInfoArbitrary`: Generates random shipping information

### Integration Testing

**Framework:** Playwright or Cypress for end-to-end tests

**Integration Test Focus:**
- Complete user flows (browse → add to cart → checkout → confirmation)
- Payment integration with Stripe test mode
- Email delivery verification (using email testing service)
- Database operations (create, read, update, delete)
- Admin workflows (login → add product → verify display)

**Key Integration Tests:**
1. Complete purchase flow with successful payment
2. Purchase flow with payment failure and retry
3. Admin product management (CRUD operations)
4. Cart persistence across page reloads
5. Out-of-stock product handling during checkout
6. Search functionality with various queries

### Testing Balance

- **Unit tests:** Focus on specific examples, edge cases (empty cart, invalid inputs), and error conditions
- **Property tests:** Verify universal properties across all inputs (cart calculations, data persistence, uniqueness constraints)
- **Integration tests:** Validate complete workflows and external integrations

This dual approach ensures both concrete bug detection (unit tests) and general correctness verification (property tests), providing comprehensive coverage without excessive test duplication.

## Deployment and Infrastructure

### Hosting Platform: Vercel

**Deployment Process:**
1. Connect GitHub repository to Vercel
2. Configure environment variables in Vercel dashboard
3. Automatic deployments on push to main branch
4. Preview deployments for pull requests

**Environment Variables:**
```
DATABASE_URL=postgresql://...
STRIPE_SECRET_KEY=sk_test_...
STRIPE_PUBLISHABLE_KEY=pk_test_...
SENDGRID_API_KEY=SG...
ADMIN_USERNAME=admin
ADMIN_PASSWORD_HASH=...
JWT_SECRET=...
NEXT_PUBLIC_SITE_URL=https://eseantials.com
```

### Database: Vercel Postgres or Supabase

**Setup:**
- Create database instance
- Run migration scripts to create tables
- Seed initial product data
- Configure connection pooling

**Backup Strategy:**
- Automatic daily backups (provided by hosting service)
- Export product data weekly for redundancy

### Domain Configuration

**Domain:** eSEAntials.com

**DNS Setup:**
1. Point domain to Vercel nameservers
2. Configure SSL certificate (automatic via Vercel)
3. Set up www redirect to apex domain

### Monitoring and Analytics

**Error Monitoring:**
- Vercel Analytics for performance monitoring
- Console logging for development
- Consider Sentry for production error tracking

**Business Analytics:**
- Google Analytics for traffic and conversion tracking
- Track key metrics: page views, add-to-cart rate, checkout completion rate
- Stripe Dashboard for payment analytics

### Performance Optimization

**Image Optimization:**
- Use Next.js Image component for automatic optimization
- Serve images via Vercel CDN
- Implement responsive images with srcset

**Code Splitting:**
- Automatic code splitting via Next.js
- Lazy load non-critical components
- Minimize bundle size

**Caching Strategy:**
- Static page generation for product pages where possible
- API route caching for product catalog (revalidate every 60 seconds)
- Browser caching for static assets

### Security Measures

**HTTPS:**
- Automatic SSL via Vercel
- Force HTTPS redirects

**API Security:**
- Rate limiting on API routes (prevent abuse)
- CORS configuration (restrict to domain)
- Input validation and sanitization
- SQL injection prevention (use parameterized queries)
- XSS prevention (React's built-in escaping)

**Admin Security:**
- JWT-based authentication
- Password hashing with bcrypt
- Secure session management
- Admin routes protected by middleware

**Payment Security:**
- PCI compliance via Stripe (no card data stored)
- Stripe Elements for secure card input
- Webhook signature verification for payment events

## Future Enhancements (Post-V1)

While not part of the initial V1 deployment, these enhancements are documented for future consideration:

1. **Customer Accounts:**
   - User registration and login
   - Order history viewing
   - Saved shipping addresses
   - Wishlist functionality

2. **Advanced Inventory:**
   - Low stock email alerts
   - Automatic restock notifications to customers
   - Inventory forecasting

3. **Marketing Features:**
   - Discount codes and promotions
   - Email newsletter signup
   - Abandoned cart recovery emails
   - Product recommendations

4. **Enhanced Admin:**
   - Order fulfillment tracking
   - Shipping label generation
   - Sales analytics dashboard
   - Customer management

5. **Product Variants:**
   - Size/color options
   - Variant-specific pricing and inventory
   - Product bundles

6. **International Support:**
   - Multi-currency support
   - International shipping rates
   - Localization (multiple languages)

7. **Reviews and Ratings:**
   - Customer product reviews
   - Star ratings
   - Photo uploads from customers

8. **Social Features:**
   - Social media integration
   - Share products on social platforms
   - Instagram feed integration
