# Product Roadmap

## Phase 1: MVP (Launch-Ready)

1. [ ] Product Catalog — Create product data model and API endpoints for treats (name, description, price, images, ingredients, nutritional info). Display products in a responsive grid with filtering. `M`

2. [ ] Product Detail Pages — Individual product pages with image gallery, full description, ingredient list, nutritional information, and add-to-cart functionality. `S`

3. [ ] Shopping Cart — Persistent cart with add/remove/update quantities, cart summary, and subtotal calculation. Store in localStorage with sync to backend when logged in. `M`

4. [ ] WhatsApp Order Integration — "Order via WhatsApp" button that generates a pre-filled WhatsApp message with cart contents and customer details for manual order processing. `S`

5. [ ] Contact & Location Page — Business contact information, delivery areas in Cochabamba, operating hours, and embedded map showing service area. `XS`

6. [ ] Landing Page Polish — Enhance existing landing page with product highlights, testimonials section, and clear calls-to-action for shopping and WhatsApp ordering. `S`

## Phase 2: E-Commerce Core

7. [ ] User Authentication — Email/password registration and login with JWT tokens. Password reset flow via email. Session management. `M`

8. [ ] Customer Accounts — User profile with saved delivery addresses, contact preferences, and account settings. `S`

9. [ ] Checkout Flow — Multi-step checkout: delivery address, delivery time selection, order review, and payment method selection. `M`

10. [ ] Payment Integration (QR/Transfer) — Integrate Bolivian QR code payments and bank transfer options. Generate QR codes, provide transfer instructions, manual payment confirmation by admin. `L`

11. [ ] Payment Integration (Credit Card) — Integrate credit card processing via local Bolivian payment gateway. Secure card handling, transaction confirmation. `L`

12. [ ] Order Confirmation — Email confirmation with order details, estimated delivery, and order tracking link. WhatsApp notification option. `S`

13. [ ] Order History — Customer-facing order history page showing past orders with status, items, totals, and reorder functionality. `S`

## Phase 3: Business Operations

14. [ ] Admin Dashboard — Protected admin area with overview stats (orders today, revenue, pending orders) and navigation to management sections. `M`

15. [ ] Order Management — Admin interface to view all orders, filter by status, update order status (pending, confirmed, preparing, out for delivery, delivered), and add notes. `M`

16. [ ] Product Management — Admin CRUD interface for products: add new treats, update prices, manage inventory levels, upload images, toggle availability. `M`

17. [ ] Customer Management — Admin view of all customers, order history per customer, and ability to add notes or tags. `S`

## Phase 4: Growth Features

18. [ ] Reviews & Ratings — Allow verified purchasers to leave star ratings and written reviews. Display average rating and reviews on product pages. Admin moderation. `M`

19. [ ] Subscription Orders — Recurring order setup: select products, frequency (weekly, biweekly, monthly), and payment method. Automatic order creation and payment processing. `L`

20. [ ] Favorites/Wishlist — Allow customers to save products to a favorites list for quick access and reordering. `S`

21. [ ] Promotional Codes — Admin-created discount codes (percentage or fixed amount) with expiration dates and usage limits. Apply at checkout. `M`

22. [ ] Analytics Dashboard — Business metrics: sales over time, popular products, customer retention, average order value, conversion rates. `M`

23. [ ] Inventory Alerts — Automatic notifications when product stock falls below threshold. Low stock indicators on admin dashboard. `S`

---

> Notes
> - Order items by technical dependencies and product architecture
> - Each item should represent an end-to-end (frontend + backend) functional and testable feature
> - Phase 1 targets launch with minimal viable online presence
> - Phase 2 enables full e-commerce without manual order processing
> - Phase 3 provides business tools for sustainable operations
> - Phase 4 drives customer retention and business growth
