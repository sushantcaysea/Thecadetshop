# The Cadet Shop

A production-quality React ecommerce application for military uniforms and tactical gear. Built for an interview project showcasing modern web development practices with a military-themed professional aesthetic.

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

The application will be available at `http://localhost:5173`

## 🗄️ Database Setup (NEW!)

This application now uses **Supabase** for cloud database and user analytics! 

### Quick Database Setup:
1. **Run SQL Setup**: Copy contents of `src/lib/database-setup.sql` and run in your Supabase SQL Editor
2. **Migrate Data**: Login as admin and use the "Run Migration" button in the dashboard
3. **View Analytics**: See comprehensive user analytics in the admin dashboard

📖 **Detailed Instructions**: See `DATABASE_SETUP.md` for complete setup guide.

### 🔍 New Analytics Features:
- **User Location Tracking**: See where customers login from
- **Shopping Behavior**: Track page views, product views, cart actions
- **Device Analytics**: Monitor device types, browsers, session duration
- **Real-time Stats**: Live active user count and session monitoring
- **Geographic Insights**: Revenue and user distribution by location

## 🔐 Demo Credentials

The application requires login to access all features. Use these demo accounts:

### Customer Account
- **Email:** `customer@thecadetshop.com`
- **Password:** `Cadet1234`
- **Access:** Full shopping experience, cart, checkout, orders

### Admin Account
- **Email:** `admin@thecadetshop.com`
- **Password:** `Admin1234`
- **Access:** Admin dashboard, product management, order management, inventory, **user analytics**

## 🏗️ Architecture Overview

### Tech Stack
- **Frontend:** React 18 with TypeScript
- **Build Tool:** Vite for fast development and optimized builds
- **Routing:** React Router v6 for client-side navigation
- **Styling:** Tailwind CSS with custom military theme
- **State Management:** Zustand for lightweight, scalable state
- **Forms:** React Hook Form with Zod validation
- **Icons:** Lucide React for consistent iconography
- **Database:** Supabase (PostgreSQL) with real-time features
- **Analytics:** Custom user behavior tracking system
- **Testing:** Vitest + React Testing Library
- **Code Quality:** ESLint + Prettier

### Project Structure
```
src/
├── components/          # Reusable UI components
│   ├── ui/             # Base UI components (Button, Modal, etc.)
│   ├── Header.tsx      # Main navigation
│   ├── Footer.tsx      # Site footer
│   └── Layout.tsx      # App shell
├── pages/              # Route components
│   ├── customer/       # Customer-facing pages
│   ├── admin/          # Admin panel pages
│   └── LoginPage.tsx   # Authentication
├── store/              # Zustand state stores
├── services/           # API layer and mock data
├── types/              # TypeScript definitions
├── utils/              # Helper functions and constants
└── test/               # Test utilities
```

### Key Features Implemented

#### Authentication & Authorization
- Login-first approach with route protection
- Role-based access (Customer/Admin)
- Persistent sessions with localStorage
- Secure logout with cleanup

#### Customer Experience
- **Home Dashboard:** Hero section, featured categories, best sellers, trust badges
- **Product Catalog:** Search, filtering, sorting, pagination
- **Product Details:** Image gallery, size/color selection, reviews, care instructions
- **Shopping Cart:** Persistent cart, quantity updates, size/color variants
- **Checkout Flow:** Multi-step process with shipping, payment, confirmation
- **Order Management:** Order history, detailed order views, status tracking
- **Profile Settings:** Account management and preferences

#### Admin Panel
- **Dashboard:** KPI cards, recent orders, sales metrics
- **Product Management:** Full CRUD operations with image handling
- **Order Management:** Status updates, delivery tracking
- **Inventory Management:** Stock levels, size variants, low stock alerts

#### Payment System
- **Payment Methods:** eSewa, Khalti, Credit Card, Cash on Delivery
- **Payment Simulation:** Realistic success/failure scenarios
- **Transaction Tracking:** Reference numbers, payment status
- **Order Confirmation:** Detailed receipts with payment info

### Design System

#### Color Palette
- **Military Olive:** `#6B7C32` - Primary brand color
- **Forest Green:** `#355E3B` - Secondary actions
- **Sand:** `#C19A6B` - Accent and highlights  
- **Gold:** `#D4AF37` - Premium elements and badges
- **Black/White/Gray:** Supporting neutrals

#### Typography
- **Font:** Poppins (Google Fonts) applied globally
- **Hierarchy:** Clear heading scales with appropriate weights
- **Readability:** Optimized line heights and spacing

#### Components
- **Buttons:** Primary, secondary, outline, ghost variants
- **Cards:** Consistent shadows, borders, hover states
- **Badges:** Status indicators with semantic colors
- **Forms:** Accessible inputs with validation states
- **Loading States:** Skeleton screens for better UX

## 🛍️ Shopping Features

### Product Catalog
- **40+ Products** across 10 categories
- **Advanced Filtering:** Category, price, size, availability, rating
- **Search:** Full-text search across names, descriptions, SKUs, tags
- **Sorting:** Featured, price, newest, rating, alphabetical

### Categories
1. Cadet Uniforms
2. Police Uniforms  
3. Tactical Outerwear
4. Boots & Footwear
5. Headwear
6. Rank Insignia & Patches
7. Belts & Holsters
8. Training Accessories
9. Formal Dress Uniform Items
10. Clearance

### Product Features
- **Variants:** Size and color options
- **Inventory:** Real-time stock tracking
- **Pricing:** Regular and sale pricing with discount badges
- **Reviews:** Rating system with review counts
- **Images:** Product galleries with placeholder system
- **Details:** Comprehensive product information

## 💳 Checkout & Payment

### Checkout Process
1. **Cart Review:** Item verification, quantity adjustments
2. **Shipping Information:** Address collection with validation
3. **Payment Method:** Selection from 4 payment options
4. **Order Confirmation:** Receipt with tracking information

### Payment Methods
- **eSewa:** Digital wallet with phone/ID validation
- **Khalti:** Digital wallet integration
- **Credit/Debit Card:** Mock card form with validation
- **Cash on Delivery:** No upfront payment required

### Payment Simulation
- **Success Rate:** 90% success, 10% failure for realistic testing
- **Transaction References:** Generated transaction IDs
- **Status Tracking:** Payment and delivery status separation

## 🔧 Development Commands

```bash
# Development
npm run dev          # Start dev server
npm run build        # Production build
npm run preview      # Preview production build

# Code Quality
npm run lint         # ESLint checking
npm run lint:fix     # Auto-fix ESLint issues

# Testing
npm test             # Run tests
npm run test:ui      # Test UI interface
```

## 🎯 Interview Talking Points

### Technical Excellence
- **Modern React Patterns:** Hooks, context, custom hooks
- **TypeScript Integration:** Full type safety with proper interfaces
- **Performance Optimization:** Code splitting, lazy loading, memoization
- **Accessibility:** WCAG compliance, keyboard navigation, screen readers
- **Responsive Design:** Mobile-first approach with Tailwind breakpoints

### State Management
- **Zustand Benefits:** Lightweight, no boilerplate, TypeScript-friendly
- **Store Architecture:** Separated concerns (auth, products, cart, orders)
- **Persistence:** localStorage integration for cart and auth
- **Error Handling:** Centralized error management with user feedback

### API Design
- **Mock API Layer:** Realistic async operations with delays
- **Error Simulation:** Network failures and retry mechanisms  
- **Data Persistence:** localStorage for demo data persistence
- **Type Safety:** Full TypeScript coverage for API responses

### User Experience
- **Loading States:** Skeleton screens and loading indicators
- **Error States:** Graceful error handling with recovery options
- **Empty States:** Helpful messaging and call-to-actions
- **Micro-interactions:** Hover effects, transitions, animations

### Security Considerations
- **Route Protection:** Authentication guards on all routes
- **Role-based Access:** Admin-only routes and features
- **Input Validation:** Client-side validation with Zod schemas
- **XSS Prevention:** Proper data sanitization and escaping

## 📱 Responsive Design

- **Mobile:** Optimized for phones (320px+)
- **Tablet:** Enhanced experience for tablets (768px+)  
- **Desktop:** Full-featured desktop experience (1024px+)
- **Large Screens:** Optimized for large displays (1440px+)

## ♿ Accessibility Features

- **Keyboard Navigation:** Full keyboard support
- **Screen Readers:** Proper ARIA labels and semantic HTML
- **Color Contrast:** WCAG AA compliant color ratios
- **Focus Management:** Visible focus indicators
- **Alternative Text:** Descriptive alt text for images

## 🚀 Production Readiness

### Performance
- **Bundle Optimization:** Tree shaking, code splitting
- **Image Optimization:** Placeholder system with lazy loading
- **Caching Strategy:** Proper cache headers and strategies
- **Core Web Vitals:** Optimized for Google's performance metrics

### Monitoring & Analytics
- **Error Boundaries:** React error boundaries for graceful failures
- **Performance Monitoring:** Ready for integration with monitoring tools
- **User Analytics:** Event tracking structure in place
- **A/B Testing:** Component structure supports testing frameworks

### Deployment
- **Build Process:** Optimized production builds
- **Environment Variables:** Configuration management
- **Static Assets:** Proper asset handling and optimization
- **CDN Ready:** Structured for CDN deployment

## 🎨 Design Highlights

- **Military Aesthetic:** Professional military-inspired design
- **Subtle Textures:** Camo patterns used sparingly for visual interest
- **Typography Hierarchy:** Clear information architecture
- **Consistent Spacing:** Systematic spacing scale
- **Hover States:** Polished micro-interactions throughout
- **Loading Animations:** Smooth transitions and feedback

## 📊 Sample Data

The application includes comprehensive sample data:
- **40+ Products** with realistic names, descriptions, and pricing
- **10 Categories** with subcategories and descriptions
- **User Accounts** with different permission levels
- **Order History** with various order states
- **Payment Records** with transaction references

## 🔮 Future Enhancements

- **Real Payment Integration:** Stripe, PayPal, or local payment gateways
- **Inventory Management:** Advanced stock tracking and alerts
- **Customer Reviews:** Full review system with moderation
- **Wishlist Feature:** Save items for later functionality
- **Advanced Search:** Elasticsearch integration for better search
- **Mobile App:** React Native version for mobile platforms

---

**Built with ❤️ for military professionals who demand excellence.**