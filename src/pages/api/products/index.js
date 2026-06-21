import { connectToDatabase } from '@/lib/db';
import Product from '@/models/Product';
import { getSession } from '@/lib/auth';

export default async function handler(req, res) {
  await connectToDatabase();
  const session = getSession(req);

  if (req.method === 'GET') {
    try {
      const { limit } = req.query;
      let query = Product.find({}).sort({ createdAt: -1 });
      
      if (limit) {
        query = query.limit(parseInt(limit, 10));
      }

      const products = await query;
      return res.status(200).json(products);
    } catch (error) {
      console.error('Fetch products error:', error);
      return res.status(500).json({ message: 'Error fetching products' });
    }
  }

  if (req.method === 'POST') {
    if (!session) {
      return res.status(401).json({ message: 'Unauthorized. Please sign in.' });
    }

    try {
      const { title, description, price, category, brand, rating, thumbnail } = req.body;

      if (!title || !price) {
        return res.status(400).json({ message: 'Title and Price are required fields' });
      }

      const newProduct = await Product.create({
        title,
        description,
        price: parseFloat(price),
        category,
        brand,
        rating: rating ? parseFloat(rating) : 4.5,
        thumbnail: thumbnail || undefined,
        creatorId: session.id
      });

      return res.status(201).json(newProduct);
    } catch (error) {
      console.error('Create product error:', error);
      return res.status(500).json({ message: 'Error creating product' });
    }
  }

  return res.status(455).json({ message: 'Method not allowed' });
}
