# GreenNest - Farm to Table Platform

A modern farm-to-consumer platform connecting local farmers with customers for fresh, organic produce.

## Features

- **Multi-role Authentication**: Customer, Farmer, Delivery Partner, and Admin roles
- **Product Catalog**: Browse and search fresh produce with filters
- **Shopping Cart**: Multi-farmer cart support with persistent state
- **Order Management**: Place orders, track deliveries, and view history
- **Farmer Dashboard**: Manage products, stock, and orders
- **Delivery Dashboard**: Full-time/part-time availability and order tracking
- **KYC Verification**: Document upload and verification system
- **Subscriptions**: Weekly produce delivery plans
- **Responsive Design**: Mobile-first with beautiful eco-friendly design

## Tech Stack

- **Frontend**: React 18, Vite, Tailwind CSS
- **Backend**: Node.js, Express.js, MongoDB Atlas
- **Authentication**: JWT (JSON Web Tokens)
- **Database ODM**: Mongoose
- **UI Components**: shadcn/ui
- **Routing**: React Router v6
- **State Management**: React Context API
- **Icons**: Lucide React
- **Notifications**: Sonner

## Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:8080`

## Project Structure

```
src/
├── components/        # Reusable UI components
│   ├── ui/           # shadcn components
│   ├── Navbar.tsx
│   ├── Footer.tsx
│   └── ProductCard.tsx
├── contexts/         # React contexts
│   ├── AuthContext.tsx
│   └── CartContext.tsx
├── pages/            # Page components
│   ├── Home.tsx
│   ├── Login.tsx
│   ├── Signup.tsx
│   ├── Products.tsx
│   ├── Cart.tsx
│   ├── FarmerProducts.tsx
│   └── DeliveryDashboard.tsx
└── assets/           # Images and static files
```

## Usage

### Customer Flow
1. Browse products on homepage
2. Sign up/login as customer
3. Add products to cart
4. Checkout and place order
5. Track delivery status

### Farmer Flow
1. Sign up as farmer
2. Complete KYC verification
3. Add products with images and prices
4. Manage inventory and orders

### Delivery Partner Flow
1. Sign up as delivery partner
2. Complete KYC verification
3. Set availability (full-time/part-time)
4. View and manage assigned deliveries

## Design System

Colors defined in `src/index.css`:
- Primary: Fresh Green (#22C55E)
- Secondary: Earth Brown
- Accent: Warm Orange
- Background: Off-white

Fonts: Inter (headings), Open Sans (body)

## Demo Credentials

The authentication is currently mocked. Use any email/password to login and select your role.

## Future Enhancements

- Real-time order tracking with Google Maps
- Payment gateway (Stripe/Razorpay)
- SMS/Email notifications
- Admin dashboard
- Review and rating system
- Advanced analytics

## License

MIT
