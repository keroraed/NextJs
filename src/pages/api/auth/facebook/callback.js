import { setSessionCookie } from '@/lib/auth';

export default async function handler(req, res) {
  const { code } = req.query;
  const clientId = process.env.FACEBOOK_CLIENT_ID;
  const clientSecret = process.env.FACEBOOK_CLIENT_SECRET;

  if (!code || !clientId || !clientSecret) {
    res.writeHead(302, { Location: '/api/auth/mock?provider=facebook' });
    res.end();
    return;
  }

  try {
    const redirectUri = `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/api/auth/facebook/callback`;
    const tokenUrl = `https://graph.facebook.com/v12.0/oauth/access_token?client_id=${clientId}&redirect_uri=${encodeURIComponent(redirectUri)}&client_secret=${clientSecret}&code=${code}`;

    const tokenRes = await fetch(tokenUrl);
    const tokenData = await tokenRes.json();
    const accessToken = tokenData.access_token;

    if (!accessToken) {
      res.writeHead(302, { Location: '/api/auth/mock?provider=facebook' });
      res.end();
      return;
    }

    const userUrl = `https://graph.facebook.com/me?fields=id,name,email,picture&access_token=${accessToken}`;
    const userRes = await fetch(userUrl);
    const userData = await userRes.json();

    const sessionData = {
      id: userData.id ? userData.id.toString() : `facebook-${Date.now()}`,
      username: userData.name || 'Facebook User',
      email: userData.email || '',
      image: userData.picture?.data?.url || '',
      provider: 'facebook',
    };

    setSessionCookie(res, sessionData);
    res.writeHead(302, { Location: '/pagerouter?loginSuccess=true' });
    res.end();
  } catch (err) {
    console.error('Facebook OAuth error:', err);
    res.writeHead(302, { Location: '/api/auth/mock?provider=facebook' });
    res.end();
  }
}
