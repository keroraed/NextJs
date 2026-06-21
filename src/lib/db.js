import mongoose from 'mongoose';
import Product from '../models/Product';
import Record from '../models/Record';

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/small-store';

let cached = global.mongoose;

if (!cached) {
  cached = global.mongoose = { conn: null, promise: null };
}

const DEFAULT_PRODUCTS = [
  {
    title: "Essence Mascara Lash Princess",
    description: "The Essence Mascara Lash Princess is a popular mascara known for its volume and lengthening effects. It features a special brush for defined lashes.",
    price: 9.99,
    category: "beauty",
    brand: "Essence",
    rating: 4.8,
    thumbnail: "https://cdn.dummyjson.com/products/images/beauty/Essence%20Mascara%20Lash%20Princess/thumbnail.png"
  },
  {
    title: "Eyeshadow Palette with 12 Colors",
    description: "The Eyeshadow Palette with 12 Colors offers a versatile range of shades for creating various eye makeup looks, from natural to dramatic.",
    price: 19.99,
    category: "beauty",
    brand: "Glamour",
    rating: 4.6,
    thumbnail: "https://cdn.dummyjson.com/products/images/beauty/Eyeshadow%20Palette%20with%2012%20Colors/thumbnail.png"
  },
  {
    title: "Powder Canister",
    description: "The Powder Canister is a finely milled setting powder designed to mattify the skin, control shine, and set makeup for long-lasting wear.",
    price: 14.99,
    category: "beauty",
    brand: "VelvetTouch",
    rating: 4.3,
    thumbnail: "https://cdn.dummyjson.com/products/images/beauty/Powder%20Canister/thumbnail.png"
  },
  {
    title: "Red Lipstick",
    description: "The Red Lipstick is a classic and vibrant lip product that adds a pop of color to your lips, featuring a smooth and creamy formula.",
    price: 12.99,
    category: "beauty",
    brand: "ChicStyle",
    rating: 4.7,
    thumbnail: "https://cdn.dummyjson.com/products/images/beauty/Red%20Lipstick/thumbnail.png"
  },
  {
    title: "Red Nail Polish",
    description: "The Red Nail Polish offers a rich and glossy red shade for your nails, providing long-lasting color and a professional finish.",
    price: 8.99,
    category: "beauty",
    brand: "NailArt",
    rating: 4.5,
    thumbnail: "https://cdn.dummyjson.com/products/images/beauty/Red%20Nail%20Polish/thumbnail.png"
  },
  {
    title: "Calvin Klein CK One",
    description: "CK One by Calvin Klein is a classic unisex fragrance, known for its fresh, clean, and citrusy scent profile, suitable for daily wear.",
    price: 49.99,
    category: "fragrances",
    brand: "Calvin Klein",
    rating: 4.85,
    thumbnail: "https://cdn.dummyjson.com/products/images/fragrances/Calvin%20Klein%20CK%20One/thumbnail.png"
  },
  {
    title: "Chanel Coco Mademoiselle",
    description: "Coco Mademoiselle by Chanel is a sophisticated and oriental fragrance for women, featuring notes of orange, patchouli, and Turkish rose.",
    price: 129.99,
    category: "fragrances",
    brand: "Chanel",
    rating: 4.9,
    thumbnail: "https://cdn.dummyjson.com/products/images/fragrances/Chanel%20Coco%20Mademoiselle/thumbnail.png"
  },
  {
    title: "Dior Sauvage",
    description: "Dior Sauvage is a popular men's fragrance featuring fresh and woody notes, providing a powerful and raw scent experience.",
    price: 95.00,
    category: "fragrances",
    brand: "Dior",
    rating: 4.75,
    thumbnail: "https://cdn.dummyjson.com/products/images/fragrances/Dior%20Sauvage/thumbnail.png"
  }
];

const DEFAULT_RECORDS = [
  {
    title: "Growth Record 2026",
    description: "First quarter growth and expansion report for Kero Store.",
    category: "Financial",
    value: 84500
  },
  {
    title: "Product Quality Audits",
    description: "Internal compliance review score representing high quality standards.",
    category: "Compliance",
    value: 98.4
  },
  {
    title: "Customer Support Satisfaction Index",
    description: "Average customer satisfaction rating out of 100 based on surveys.",
    category: "Customer Relations",
    value: 94.2
  },
  {
    title: "Active Monthly Users",
    description: "Total unique visitor count registered in June 2026.",
    category: "Analytics",
    value: 123000
  },
  {
    title: "Operational Efficiency Score",
    description: "Logistics and shipping process speed benchmark score.",
    category: "Operations",
    value: 89.1
  }
];

export async function connectToDatabase() {
  if (cached.conn) {
    return cached.conn;
  }

  if (!cached.promise) {
    const opts = {
      bufferCommands: false,
    };

    cached.promise = mongoose.connect(MONGODB_URI, opts).then((mongooseInstance) => {
      return mongooseInstance;
    });
  }

  try {
    cached.conn = await cached.promise;
    
    // Seed Database if empty
    const productCount = await Product.countDocuments();
    if (productCount === 0) {
      await Product.insertMany(DEFAULT_PRODUCTS);
      console.log("Database seeded with default products.");
    }
    
    const recordCount = await Record.countDocuments();
    if (recordCount === 0) {
      await Record.insertMany(DEFAULT_RECORDS);
      console.log("Database seeded with default records.");
    }
    
  } catch (e) {
    cached.promise = null;
    throw e;
  }

  return cached.conn;
}
