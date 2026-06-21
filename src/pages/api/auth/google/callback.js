import { setSessionCookie } from '@/lib/auth';

export default async function handler(req, res) {
  const { code } = req.query;
  const clientId = process.env.GOOGLE_CLIENT_ID;
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET;

  if (!code || !clientId || !clientSecret) {
    res.writeHead(302, { Location: '/api/auth/mock?provider=google' });
    res.end();
    return;
  }

  try {
    const tokenUri = 'https://oauth2.googleapis.com/token';
    const redirectUri = `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/api/auth/google/callback`;

    const tokenRes = await fetch(tokenUri, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: new URLSearchParams({
        code,
        client_id: clientId,
        client_secret: clientSecret,
        redirect_uri: redirectUri,
        grant_type: 'authorization_code',
      }),
    });

    const tokenData = await tokenRes.json();
    const accessToken = tokenData.access_token;

    if (!accessToken) {
      res.writeHead(302, { Location: '/api/auth/mock?provider=google' });
      res.end();
      return;
    }

    const userRes = await fetch('https://www.googleapis.com/oauth2/v2/userinfo', {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    });

    const userData = await userRes.json();

    const sessionData = {
      id: userData.id ? userData.id.toString() : `google-${Date.now()}`,
      username: userData.name || userData.email.split('@')[0] || 'Google User',
      email: userData.email || '',
      image: userData.picture || '',
      provider: 'google',
    };

    setSessionCookie(res, sessionData);
    res.writeHead(302, { Location: '/pagerouter?loginSuccess=true' });
    res.end();
  } catch (err) {
    console.error('Google OAuth error:', err);
    res.writeHead(302, { Location: '/api/auth/mock?provider=google' });
    res.end();
  }
}
