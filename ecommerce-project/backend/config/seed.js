// Run with: npm run seed
// Populates the database with demo products so the site isn't empty on first run.
import "dotenv/config";
import mongoose from "mongoose";
import productModel from "../models/productModel.js";

const demoProducts = [
  {
    name: "Nova Canvas Tote",
    description: "A roomy, durable canvas tote for everyday errands and weekend trips.",
    price: 42,
    category: "Bags",
    image: ["https://picsum.photos/seed/nova-tote/600/600"],
    sizes: ["One Size"],
    bestseller: true,
  },
  {
    name: "Classic Oxford Shirt",
    description: "A tailored cotton oxford shirt that moves easily from desk to dinner.",
    price: 68,
    category: "Shirts",
    image: ["https://picsum.photos/seed/nova-oxford/600/600"],
    sizes: ["S", "M", "L", "XL"],
    bestseller: true,
  },
  {
    name: "Everyday Wool Sweater",
    description: "Soft merino-blend knit designed for layering through every season.",
    price: 89,
    category: "Sweaters",
    image: ["https://picsum.photos/seed/nova-sweater/600/600"],
    sizes: ["S", "M", "L"],
    bestseller: false,
  },
  {
    name: "Relaxed Denim Jacket",
    description: "A washed denim jacket with a relaxed fit and reinforced stitching.",
    price: 95,
    category: "Jackets",
    image: ["https://picsum.photos/seed/nova-denim/600/600"],
    sizes: ["S", "M", "L", "XL"],
    bestseller: true,
  },
  {
    name: "Minimal Leather Belt",
    description: "Full-grain leather belt with a solid brass buckle, built to last.",
    price: 38,
    category: "Accessories",
    image: ["https://picsum.photos/seed/nova-belt/600/600"],
    sizes: ["S", "M", "L"],
    bestseller: false,
  },
  {
    name: "Everyday Chino Trousers",
    description: "Slim-tapered chinos in a brushed twill that resists wrinkling.",
    price: 72,
    category: "Trousers",
    image: ["https://picsum.photos/seed/nova-chino/600/600"],
    sizes: ["S", "M", "L", "XL"],
    bestseller: false,
  },
  {
    name: "Lightweight Rain Shell",
    description: "Packable, water-resistant shell for unpredictable weather.",
    price: 110,
    category: "Jackets",
    image: ["https://picsum.photos/seed/nova-shell/600/600"],
    sizes: ["S", "M", "L"],
    bestseller: false,
  },
  {
    name: "Ribbed Beanie",
    description: "A snug ribbed-knit beanie in brushed cotton.",
    price: 24,
    category: "Accessories",
    image: ["https://picsum.photos/seed/nova-beanie/600/600"],
    sizes: ["One Size"],
    bestseller: true,
  },
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("✅ Connected to database for seeding");

    await productModel.deleteMany({});
    const withDates = demoProducts.map((p) => ({ ...p, date: Date.now() }));
    await productModel.insertMany(withDates);

    console.log(`✅ Seeded ${withDates.length} demo products`);
    process.exit(0);
  } catch (error) {
    console.error("❌ Seeding failed:", error.message);
    process.exit(1);
  }
};

seedDB();
