import { connectToDatabase } from '@/lib/db';
import User from '@/models/User';
import { verifyPassword, setSessionCookie } from '@/lib/auth';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(455).json({ message: 'Method not allowed' });
  }

  try {
    await connectToDatabase();
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ message: 'Username and password are required' });
    }

    const user = await User.findOne({ username: username.toLowerCase().trim() });
    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const isValid = verifyPassword(password, user.password);
    if (!isValid) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const sessionData = {
      id: user._id.toString(),
      username: user.username,
      provider: 'local'
    };

    setSessionCookie(res, sessionData);
    return res.status(200).json({ message: 'Logged in successfully', user: { username: user.username } });

  } catch (error) {
    console.error('Signin error:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
}
