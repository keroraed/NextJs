import mongoose from 'mongoose';

const ProductSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please provide a title for this product.'],
    maxlength: [100, 'Title cannot be more than 100 characters.'],
  },
  description: {
    type: String,
    maxlength: [1000, 'Description cannot be more than 1000 characters.'],
  },
  price: {
    type: Number,
    required: [true, 'Please provide a price.'],
  },
  category: {
    type: String,
  },
  brand: {
    type: String,
  },
  rating: {
    type: Number,
    default: 4.5,
  },
  thumbnail: {
    type: String,
    default: 'https://cdn.dummyjson.com/products/images/beauty/Essence%20Mascara%20Lash%20Princess/thumbnail.png',
  },
  creatorId: {
    type: String,
  }
}, {
  timestamps: true,
});

export default mongoose.models.Product || mongoose.model('Product', ProductSchema);
