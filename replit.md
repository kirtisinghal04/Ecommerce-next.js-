# Next.js E-Commerce Application - Replit Project

## Project Overview
This is a full-featured Next.js 14 e-commerce application demonstrating different rendering strategies as per the assignment requirements.

## Recent Changes
- **October 27, 2025**: Complete project setup with all required features
  - Created Next.js 14 app with TypeScript and Tailwind CSS
  - Implemented MongoDB integration with Mongoose ODM
  - Built all required pages with different rendering strategies:
    - Home page (/) with SSG and client-side filtering
    - Product detail pages (/products/[slug]) with ISR (60s revalidation)
    - Inventory dashboard (/dashboard) with SSR
    - Admin panel (/admin) with CSR
  - Created full REST API with authentication
  - Added seed data script with 12 sample products
  - Designed modern, responsive UI with Tailwind CSS

## Architecture

### Rendering Strategies
1. **SSG (Static Site Generation)** - Home page
   - Pre-rendered at build time for optimal performance
   - Client-side filtering for interactivity
   
2. **ISR (Incremental Static Regeneration)** - Product detail pages
   - Static pages with 60-second revalidation
   - Automatic updates for price/inventory changes
   
3. **SSR (Server-Side Rendering)** - Dashboard
   - Real-time data fetched on every request
   - Always fresh inventory statistics
   
4. **CSR (Client-Side Rendering)** - Admin panel
   - Interactive forms and dynamic UI
   - Client-side data fetching

### Database
- **MongoDB** with Mongoose ODM
- Product schema with indexes on slug and category
- Connection caching for serverless optimization

### API Routes
- `GET /api/products` - Fetch all products
- `GET /api/products/[slug]` - Fetch single product
- `POST /api/products` - Create product (protected)
- `PUT /api/products/update/[id]` - Update product (protected)

## MongoDB Setup Instructions

### Important: MongoDB Configuration
Since Replit doesn't have built-in MongoDB, you have two options:

#### Option 1: MongoDB Atlas (Recommended for Replit)
1. Create a free account at [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
2. Create a new cluster (free tier available)
3. Get your connection string
4. Update `.env.local` with your connection string:
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/ecommerce
   ```
5. Run the seed script: `npm run seed`

#### Option 2: Local MongoDB (For Local Development)
1. Install MongoDB locally
2. Start MongoDB service: `mongod`
3. Connection string is already set in `.env.local`
4. Run the seed script: `npm run seed`

### First-Time Setup Steps
1. **Set up MongoDB** (see options above)
2. **Update environment variables** in `.env.local`
3. **Run seed script**: `npm run seed`
4. **Restart the workflow** - The Next.js server will automatically connect to MongoDB

## User Preferences
- TypeScript for type safety
- Tailwind CSS for styling
- Mongoose ODM for MongoDB
- Modern App Router features
- Responsive design patterns

## Project Structure
```
├── app/
│   ├── api/products/       # API routes
│   ├── products/[slug]/    # Product detail (ISR)
│   ├── dashboard/          # Dashboard (SSR)
│   ├── admin/              # Admin panel (CSR)
│   ├── layout.tsx          # Root layout
│   └── page.tsx            # Home (SSG with CSR filtering)
├── components/             # Reusable components
├── lib/                    # Utilities (DB, auth)
├── models/                 # Mongoose models
├── types/                  # TypeScript types
└── scripts/                # Database seed script
```

## Key Features
- ✅ Multiple rendering strategies (SSG, ISR, SSR, CSR)
- ✅ MongoDB integration with Mongoose
- ✅ API routes with authentication
- ✅ Modern, attractive UI with Tailwind CSS
- ✅ TypeScript throughout
- ✅ Responsive design
- ✅ Search and filtering
- ✅ Real-time dashboard
- ✅ Admin product management
- ✅ Comprehensive documentation

## Default Admin Credentials
- **API Key**: `admin-secret-key` (set in `.env.local`)
- Use this key in the Admin panel to create/update products

## Running the Project
The Next.js development server is configured to run on port 5000 automatically.
All routes are accessible once MongoDB is properly configured and seeded.

## Testing Checklist
- [ ] Home page loads with product cards
- [ ] Search and category filtering works
- [ ] Product detail pages show correct information
- [ ] Dashboard displays real-time statistics
- [ ] Admin panel can create new products (with API key)
- [ ] Admin panel can edit existing products (with API key)

## Assignment Requirements Completion
✅ Frontend with multiple pages using different rendering strategies  
✅ Backend using Next.js API routes  
✅ MongoDB database integration  
✅ README with rendering choices explained  
✅ TypeScript implementation (Bonus)  
✅ Modern App Router features (Bonus)  
✅ Attractive, responsive UI  
✅ API authentication for admin routes

## Notes
- The seed script creates 12 sample products across 6 categories
- Low stock alerts appear for products with < 10 units
- The app is ready for Vercel deployment
- All rendering strategies are clearly labeled in the UI for educational purposes
