import { connectToDatabase } from '@/lib/db';
import User from '@/models/User';
import { hashPassword, setSessionCookie } from '@/lib/auth';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(455).json({ message: 'Method not allowed' });
  }

  try {
    await connectToDatabase();
    const { username, password } = req.body;

    if (!username || !password || username.trim().length < 3 || password.length < 6) {
      return res.status(400).json({ message: 'Username must be >= 3 chars, password must be >= 6 chars' });
    }

    const existingUser = await User.findOne({ username: username.toLowerCase().trim() });
    if (existingUser) {
      return res.status(409).json({ message: 'Username already exists' });
    }

    const hashedPassword = hashPassword(password);
    const user = await User.create({
      username: username.toLowerCase().trim(),
      password: hashedPassword
    });

    const sessionData = {
      id: user._id.toString(),
      username: user.username,
      provider: 'local'
    };

    setSessionCookie(res, sessionData);
    return res.status(201).json({ message: 'Signed up successfully', user: { username: user.username } });

  } catch (error) {
    console.error('Signup error:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
}
