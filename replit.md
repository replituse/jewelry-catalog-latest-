# Jewellery Catalog Application

## Overview
This project is a modern, responsive web application for a Jewellery catalog, built with React and Express. Its primary purpose is to display a wide range of Jewellery products, including categories, featured items, and a dynamic carousel. Users can browse, search, and view detailed information for various items like necklaces, rings, and earrings. The application features a golden Jewellery theme, smooth animations, social media integration, and a dynamic product customization system with real-time pricing for gold and diamond products. The application is designed for scalability and efficient deployment on platforms like Vercel.

## User Preferences
Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Technology Stack**: React 18 (TypeScript), Vite, Wouter (routing), TanStack Query (server state), Framer Motion (animations), Tailwind CSS with shadcn/ui (styling).
- **Design Decisions**: Component-based UI using shadcn/ui, custom golden Jewellery theme, mobile-first responsive design, TanStack Query for server state management, and modular file organization.
- **UI/UX Decisions**: Elegant golden theme, responsive design, smooth animations, interactive 5-star Google review widget, enhanced category section with animated golden lines, stylish gradient titles, social media icons with brand colors, curved drawer animation, and product sharing options.
- **Feature Specifications**:
    - **Dynamic Product Customization**: Schema-driven filters for gold (carat, color) and diamond (cut, clarity, carat weight, color) products with real-time price updates. Includes a "Customized" badge and proper state management.
    - **Product Display**: Auto-scroll with hover pause for "New Arrival" and "Trending Collection" sections, full image display, and collapsible product specifications.

### Backend Architecture
- **Technology Stack**: Express.js (TypeScript), Vercel Serverless Functions, MongoDB (native driver), Zod (validation), @vercel/node.
- **API Structure**: Dual mode supporting a unified Express server for development and individual serverless functions (under `/api`) for Vercel production deployment.
- **API Endpoints**: CRUD operations for `/api/categories` and `/api/products` (including new arrivals and trending), `/api/carousel` for homepage images, `/api/shop-info` for store details, and `/api/rates` for live gold/silver rates.
- **System Design Choices**:
    - **Serverless MongoDB**: Cached client for performance in serverless environments.
    - **API Logging**: Comprehensive logging for all API calls in the browser console.
    - **Validation**: Zod schemas ensure type safety and data integrity.
    - **Error Handling**: Consistent error responses with appropriate HTTP status codes.
    - **Back Button Navigation**: Uses `window.history.back()` for native browser navigation.

### Data Storage
- **Database**: MongoDB was chosen for its flexible, document-based storage, suitable for varying product attributes and nested structures in a catalog application.
- **Collections**: `products`, `categories`, `carouselImages`, `shopInfo`, `users`.
- **Schema Design**: Includes fields for product details, category references, image URLs, and shop contact information.

## External Dependencies

- **UI Component Library**: @radix-ui/* components and shadcn/ui for accessible and customizable UI.
- **Database Service**: MongoDB Atlas or compatible MongoDB service (configured via `MONGODB_URI`).
- **Third-party Integrations**:
    - **Live Rates**: Moneycontrol.com for live 24K/22K Gold and Silver rates, unified to 10 grams, with hourly caching.
    - **Social Media**: Facebook, Instagram, Pinterest, and YouTube.
    - **Communication**: WhatsApp integration for direct customer contact.
    - **Reviews**: Google Review system with a 5-star rating widget.
    - **Typography**: Google Fonts (Playfair Display, Poppins, Cormorant Garamond).
- **Deployment**: Vercel for serverless deployment.