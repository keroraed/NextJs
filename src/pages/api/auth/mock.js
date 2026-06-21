import { setSessionCookie } from '@/lib/auth';

export default async function handler(req, res) {
  const { provider } = req.query;

  if (!provider || !['github', 'google', 'facebook'].includes(provider)) {
    return res.status(400).json({ message: 'Invalid or missing provider' });
  }

  // Create details based on provider
  let mockUser = {
    id: `mock-${provider}-${Date.now()}`,
    username: `mock_${provider}_user`,
    email: `${provider}-mock@kero-store.com`,
    image: '',
    provider: provider
  };

  if (provider === 'github') {
    mockUser.image = 'https://github.com/github.png';
  } else if (provider === 'google') {
    mockUser.image = 'https://lh3.googleusercontent.com/a/default-user=s96-c';
  } else if (provider === 'facebook') {
    mockUser.image = 'https://upload.wikimedia.org/wikipedia/commons/b/b8/2021_Facebook_icon.svg';
  }

  setSessionCookie(res, mockUser);
  
  // Redirect to Page Router home with loginSuccess query param
  res.writeHead(302, { Location: '/pagerouter?loginSuccess=true' });
  res.end();
}
