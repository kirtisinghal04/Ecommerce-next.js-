# Next.js E-Commerce Application

A full-featured e-commerce web application built with Next.js 14, demonstrating various rendering strategies (SSG, ISR, SSR, CSR) with MongoDB integration.

## 🌟 Features

- **Home Page** - Static Site Generation (SSG) with client-side filtering
- **Product Detail Pages** - Incremental Static Regeneration (ISR) 
- **Inventory Dashboard** - Server-Side Rendering (SSR) with real-time data
- **Admin Panel** - Client-Side Rendering (CSR) for dynamic product management
- **MongoDB Integration** - Full CRUD operations with Mongoose ODM
- **API Routes** - RESTful API with authentication
- **Responsive UI** - Modern, attractive design with Tailwind CSS
- **TypeScript** - Type-safe codebase throughout

## 📋 Prerequisites

Before running this project, you need:

- Node.js 18 or higher
- MongoDB (local installation or MongoDB Atlas account)
- npm or yarn package manager

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd nextjs-ecommerce-app
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Set Up MongoDB

#### Option A: Local MongoDB
1. Install MongoDB from [mongodb.com](https://www.mongodb.com/try/download/community)
2. Start MongoDB service:
   ```bash
   mongod
   ```

#### Option B: MongoDB Atlas (Cloud)
1. Create a free account at [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
2. Create a new cluster
3. Get your connection string

### 4. Configure Environment Variables

Create a `.env.local` file in the root directory:

```env
# MongoDB Connection String
MONGODB_URI=mongodb://localhost:27017/ecommerce
# OR for MongoDB Atlas:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/ecommerce

# Admin API Key for protected routes
ADMIN_API_KEY=admin-secret-key
```

### 5. Seed the Database

Populate the database with sample products:

```bash
npm run seed
```

This will create 12 sample products across various categories.

### 6. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:5000](http://localhost:5000) in your browser (or the port shown in your terminal).

## 📁 Project Structure

```
├── app/
│   ├── api/
│   │   └── products/          # API routes
│   ├── products/[slug]/       # Product detail pages (ISR)
│   ├── dashboard/             # Inventory dashboard (SSR)
│   ├── admin/                 # Admin panel (CSR)
│   ├── layout.tsx             # Root layout
│   ├── page.tsx               # Home page (SSG)
│   └── globals.css            # Global styles
├── components/
│   ├── ProductCard.tsx        # Product card component
│   └── SearchFilter.tsx       # Search and filter component
├── lib/
│   ├── mongodb.ts             # Database connection utility
│   └── auth.ts                # Authentication helper
├── models/
│   └── Product.ts             # Mongoose Product model
├── types/
│   └── product.ts             # TypeScript type definitions
└── scripts/
    └── seed.js                # Database seed script
```

## 🎯 Rendering Strategies Explained

### 1. Home Page (/) - Static Site Generation (SSG)

**Strategy**: Static Site Generation  
**Why**: The home page displays a product catalog that benefits from being pre-rendered at build time for optimal performance. The page loads instantly with all product data, and client-side filtering provides interactivity.

**Implementation**:
- Products are fetched at build time using server components
- Static HTML is generated with all product data pre-loaded
- Client-side ProductList component handles search and category filtering
- Fast initial page load with SEO benefits and instant content display

### 2. Product Detail Pages (/products/[slug]) - Incremental Static Regeneration (ISR)

**Strategy**: Incremental Static Regeneration with 60-second revalidation  
**Why**: Product pages benefit from static generation for speed, but need periodic updates when prices or inventory changes.

**Implementation**:
```typescript
export const revalidate = 60; // Revalidate every 60 seconds
export async function generateStaticParams() {
  // Pre-generate all product pages at build time
}
```

**Benefits**:
- Fast static page delivery
- Automatic updates every 60 seconds
- New products automatically get static pages

### 3. Inventory Dashboard (/dashboard) - Server-Side Rendering (SSR)

**Strategy**: Server-Side Rendering on every request  
**Why**: The dashboard shows real-time inventory statistics that must always be current.

**Implementation**:
```typescript
export const dynamic = 'force-dynamic';
export const revalidate = 0;
```

**Benefits**:
- Always shows current inventory levels
- Real-time low stock alerts
- Up-to-date statistics on every page load

### 4. Admin Panel (/admin) - Client-Side Rendering (CSR)

**Strategy**: Client-Side Rendering with dynamic data fetching  
**Why**: Admin functionality requires interactivity, form handling, and doesn't need SEO.

**Implementation**:
```typescript
'use client';
// Uses React hooks and client-side state management
```

**Benefits**:
- Highly interactive user interface
- Real-time form validation
- Dynamic product updates without page refresh

## 🔌 API Endpoints

### Public Endpoints

- `GET /api/products` - Fetch all products
- `GET /api/products/[slug]` - Fetch single product by slug

### Protected Endpoints (Require API Key)

- `POST /api/products` - Create new product
- `PUT /api/products/[id]` - Update existing product by ID

**Authentication**: Include `x-api-key` header with your admin API key.

**Note**: The GET and PUT endpoints share the same route path. GET uses the product slug (URL-friendly name), while PUT uses the product ID for updates.

### Example API Usage

```javascript
// Create a new product
const response = await fetch('/api/products', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'x-api-key': 'your-admin-key'
  },
  body: JSON.stringify({
    name: 'New Product',
    description: 'Product description',
    price: 99.99,
    category: 'Electronics',
    inventory: 50
  })
});
```

## 🗄️ Data Model

```typescript
interface Product {
  id: string;           // Unique identifier
  name: string;         // Product name
  slug: string;         // URL-friendly identifier
  description: string;  // Product description
  price: number;        // Price in dollars
  category: string;     // Product category
  inventory: number;    // Available stock
  lastUpdated: string;  // ISO datetime string
}
```

## 🎨 UI Components

The application uses Tailwind CSS for styling with:
- Gradient backgrounds for visual appeal
- Responsive grid layouts
- Interactive hover effects
- Color-coded stock indicators
- Modern card-based designs

## 🔒 Security

- API key authentication for admin routes
- Environment variables for sensitive data
- MongoDB connection string protection
- Input validation on forms

## 🚢 Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Visit [vercel.com](https://vercel.com)
3. Import your repository
4. Add environment variables:
   - `MONGODB_URI`
   - `ADMIN_API_KEY`
5. Deploy!

The application is optimized for Vercel deployment with automatic builds and serverless functions.

## 📊 Challenges and Solutions

### Challenge 1: MongoDB Connection in Serverless Environment
**Solution**: Implemented connection caching to reuse database connections across serverless function invocations.

### Challenge 2: ISR with Dynamic Product Pages
**Solution**: Used `generateStaticParams` to pre-generate product pages and `revalidate: 60` for automatic updates.

### Challenge 3: Real-time Dashboard Updates
**Solution**: Used SSR with `force-dynamic` to ensure fresh data on every request.

### Challenge 4: Client-side Search Performance
**Solution**: Implemented efficient filtering with React state management and memoization.

## 🧪 Testing

To test the application:

1. **Home Page**: Visit `/` - verify products load and search/filter works
2. **Product Details**: Click any product - verify ISR updates work
3. **Dashboard**: Visit `/dashboard` - verify real-time statistics
4. **Admin Panel**: Visit `/admin` - test adding and editing products with API key

## 📝 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint
- `npm run seed` - Seed database with sample data

## 🤝 Contributing

This is an assignment project. Feel free to fork and modify for your own use.

## 📄 License

MIT License - feel free to use this project for learning purposes.

## 👨‍💻 Author

Built as a Next.js assignment project demonstrating modern web development practices.

---

**Built with**: Next.js 14, React 18, TypeScript, MongoDB, Tailwind CSS, Mongoose
