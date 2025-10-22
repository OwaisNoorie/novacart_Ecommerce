import mongoose from "mongoose";
import dotenv from "dotenv";
import Product from "./models/Product.js";

dotenv.config();
const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/ecommerce_simple";

const products = [
  {
    title: "Aurora Wireless Headphones",
    description: "Noise-cancelling over-ear headphones with 30h battery life.",
    price: 4999,
    image: "img/headphones.jpg",
    rating: 4.7,
    tags: ["audio", "wireless"]
  },
  {
    title: "Nimbus Smartwatch",
    description: "Fitness + notifications with vibrant AMOLED display.",
    price: 6999,
    image: "img/watch.jpg",
    rating: 4.6,
    tags: ["wearable", "fitness"]
  },
  {
    title: "Lumos Desk Lamp",
    description: "Minimal LED lamp with touch dimmer and USB-C.",
    price: 1499,
    image: "img/lamp.jpg",
    rating: 4.4,
    tags: ["home", "lighting"]
  },
  {
    title: "Voyager Backpack",
    description: "Water-resistant 24L pack with laptop sleeve.",
    price: 2499,
    image: "img/backpack.jpg",
    rating: 4.5,
    tags: ["travel", "bags"]
  },
  {
    title: "BrewPro Coffee Maker",
    description: "Programmable drip coffee maker, 1.2L carafe.",
    price: 3299,
    image: "img/coffee.jpg",
    rating: 4.3,
    tags: ["kitchen"]
  }
];

async function run() {
  await mongoose.connect(MONGO_URI);
  await Product.deleteMany({});
  await Product.insertMany(products);
  console.log("✅ Seeded products:", products.length);
  await mongoose.disconnect();
}
run().catch(e => { console.error(e); process.exit(1); });