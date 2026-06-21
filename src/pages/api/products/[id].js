import { connectToDatabase } from '@/lib/db';
import Product from '@/models/Product';
import { getSession } from '@/lib/auth';

export default async function handler(req, res) {
  await connectToDatabase();
  const { id } = req.query;
  const session = getSession(req);

  // Validate ID
  if (!id) {
    return res.status(400).json({ message: 'Product ID is required' });
  }

  // GET: Fetch product by ID
  if (req.method === 'GET') {
    try {
      const product = await Product.findById(id);
      if (!product) {
        return res.status(404).json({ message: 'Product not found' });
      }
      return res.status(200).json(product);
    } catch (error) {
      console.error('Fetch product by ID error:', error);
      return res.status(500).json({ message: 'Error fetching product' });
    }
  }

  // PUT: Update product (Auth only)
  if (req.method === 'PUT') {
    if (!session) {
      return res.status(401).json({ message: 'Unauthorized. Please sign in.' });
    }

    try {
      const { title, description, price, category, brand, rating, thumbnail } = req.body;

      if (!title || !price) {
        return res.status(400).json({ message: 'Title and Price are required' });
      }

      const product = await Product.findById(id);
      if (!product) {
        return res.status(404).json({ message: 'Product not found' });
      }

      // Update fields
      product.title = title;
      product.description = description;
      product.price = parseFloat(price);
      product.category = category;
      product.brand = brand;
      if (rating) product.rating = parseFloat(rating);
      if (thumbnail) product.thumbnail = thumbnail;

      const updatedProduct = await product.save();
      return res.status(200).json(updatedProduct);
    } catch (error) {
      console.error('Update product error:', error);
      return res.status(500).json({ message: 'Error updating product' });
    }
  }

  // DELETE: Delete product (Auth only)
  if (req.method === 'DELETE') {
    if (!session) {
      return res.status(401).json({ message: 'Unauthorized. Please sign in.' });
    }

    try {
      const product = await Product.findById(id);
      if (!product) {
        return res.status(404).json({ message: 'Product not found' });
      }

      await Product.findByIdAndDelete(id);
      return res.status(200).json({ message: 'Product deleted successfully' });
    } catch (error) {
      console.error('Delete product error:', error);
      return res.status(500).json({ message: 'Error deleting product' });
    }
  }

  return res.status(455).json({ message: 'Method not allowed' });
}
