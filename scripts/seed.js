const mongoose = require('mongoose');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/ecommerce';

const ProductSchema = new mongoose.Schema({
  id: String,
  name: String,
  slug: String,
  description: String,
  price: Number,
  category: String,
  inventory: Number,
  lastUpdated: String,
});

const Product = mongoose.models.Product || mongoose.model('Product', ProductSchema);

const sampleProducts = [
  {
    id: 'prod_1',
    name: 'Wireless Bluetooth Headphones',
    slug: 'wireless-bluetooth-headphones',
    description: 'Premium quality wireless headphones with active noise cancellation and 30-hour battery life. Perfect for music lovers and professionals.',
    price: 149.99,
    category: 'Electronics',
    inventory: 45,
    lastUpdated: new Date().toISOString(),
  },
  {
    id: 'prod_2',
    name: 'Smart Fitness Watch',
    slug: 'smart-fitness-watch',
    description: 'Track your workouts, monitor heart rate, and stay connected with this advanced fitness watch featuring GPS and water resistance.',
    price: 199.99,
    category: 'Electronics',
    inventory: 8,
    lastUpdated: new Date().toISOString(),
  },
  {
    id: 'prod_3',
    name: 'Organic Green Tea (100 Bags)',
    slug: 'organic-green-tea-100-bags',
    description: 'Premium organic green tea sourced from sustainable farms. Rich in antioxidants and perfect for daily wellness.',
    price: 24.99,
    category: 'Food & Beverages',
    inventory: 120,
    lastUpdated: new Date().toISOString(),
  },
  {
    id: 'prod_4',
    name: 'Yoga Mat with Carrying Strap',
    slug: 'yoga-mat-with-carrying-strap',
    description: 'Eco-friendly non-slip yoga mat made from natural rubber. Includes convenient carrying strap for easy transport.',
    price: 39.99,
    category: 'Sports',
    inventory: 67,
    lastUpdated: new Date().toISOString(),
  },
  {
    id: 'prod_5',
    name: 'Stainless Steel Water Bottle',
    slug: 'stainless-steel-water-bottle',
    description: 'Double-wall insulated water bottle keeps drinks cold for 24 hours or hot for 12 hours. BPA-free and eco-friendly.',
    price: 29.99,
    category: 'Sports',
    inventory: 5,
    lastUpdated: new Date().toISOString(),
  },
  {
    id: 'prod_6',
    name: 'Laptop Backpack with USB Port',
    slug: 'laptop-backpack-with-usb-port',
    description: 'Durable water-resistant backpack with padded laptop compartment and built-in USB charging port. Perfect for students and professionals.',
    price: 54.99,
    category: 'Accessories',
    inventory: 33,
    lastUpdated: new Date().toISOString(),
  },
  {
    id: 'prod_7',
    name: 'Mechanical Gaming Keyboard',
    slug: 'mechanical-gaming-keyboard',
    description: 'RGB backlit mechanical keyboard with customizable keys and tactile switches. Designed for gamers and typists.',
    price: 89.99,
    category: 'Electronics',
    inventory: 0,
    lastUpdated: new Date().toISOString(),
  },
  {
    id: 'prod_8',
    name: 'Aromatherapy Essential Oil Set',
    slug: 'aromatherapy-essential-oil-set',
    description: 'Set of 6 pure essential oils including lavender, peppermint, eucalyptus, and more. Perfect for relaxation and wellness.',
    price: 34.99,
    category: 'Health & Beauty',
    inventory: 78,
    lastUpdated: new Date().toISOString(),
  },
  {
    id: 'prod_9',
    name: 'Coffee Maker with Grinder',
    slug: 'coffee-maker-with-grinder',
    description: 'All-in-one coffee maker with built-in grinder. Programmable timer and thermal carafe for fresh coffee every morning.',
    price: 129.99,
    category: 'Home & Kitchen',
    inventory: 22,
    lastUpdated: new Date().toISOString(),
  },
  {
    id: 'prod_10',
    name: 'Portable Phone Charger 20000mAh',
    slug: 'portable-phone-charger-20000mah',
    description: 'High-capacity power bank with fast charging and multiple USB ports. Charge your devices on the go.',
    price: 44.99,
    category: 'Electronics',
    inventory: 3,
    lastUpdated: new Date().toISOString(),
  },
  {
    id: 'prod_11',
    name: 'Indoor Plant Care Kit',
    slug: 'indoor-plant-care-kit',
    description: 'Complete kit for indoor plant care including tools, fertilizer, and moisture meter. Keep your plants healthy and thriving.',
    price: 27.99,
    category: 'Home & Garden',
    inventory: 56,
    lastUpdated: new Date().toISOString(),
  },
  {
    id: 'prod_12',
    name: 'Bluetooth Speaker Waterproof',
    slug: 'bluetooth-speaker-waterproof',
    description: 'Portable waterproof Bluetooth speaker with 360-degree sound. Perfect for pool parties and outdoor adventures.',
    price: 69.99,
    category: 'Electronics',
    inventory: 41,
    lastUpdated: new Date().toISOString(),
  },
];

async function seedDatabase() {
  try {
    console.log('Connecting to MongoDB...');
    await mongoose.connect('mongodb://127.0.0.1:27017/ecommerce');
    console.log('Connected to MongoDB successfully!');

    console.log('Clearing existing products...');
    await Product.deleteMany({});
    console.log('Existing products cleared.');

    console.log('Inserting sample products...');
    await Product.insertMany(sampleProducts);
    console.log(`Successfully inserted ${sampleProducts.length} products!`);

    console.log('\nSeed data summary:');
    console.log(`- Total products: ${sampleProducts.length}`);
    console.log(`- Categories: ${[...new Set(sampleProducts.map(p => p.category))].join(', ')}`);
    console.log(`- Low stock items: ${sampleProducts.filter(p => p.inventory < 10).length}`);
    console.log(`- Out of stock items: ${sampleProducts.filter(p => p.inventory === 0).length}`);

    await mongoose.connection.close();
    console.log('\nDatabase connection closed. Seed complete!');
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();
