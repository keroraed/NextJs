import { setSessionCookie } from '@/lib/auth';

export default async function handler(req, res) {
  const { code } = req.query;
  const clientId = process.env.GITHUB_CLIENT_ID;
  const clientSecret = process.env.GITHUB_CLIENT_SECRET;

  if (!code || !clientId || !clientSecret) {
    res.writeHead(302, { Location: '/api/auth/mock?provider=github' });
    res.end();
    return;
  }

  try {
    const tokenRes = await fetch('https://github.com/login/oauth/access_token', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        client_id: clientId,
        client_secret: clientSecret,
        code,
      }),
    });

    const tokenData = await tokenRes.json();
    const accessToken = tokenData.access_token;

    if (!accessToken) {
      res.writeHead(302, { Location: '/api/auth/mock?provider=github' });
      res.end();
      return;
    }

    const userRes = await fetch('https://api.github.com/user', {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    });

    const userData = await userRes.json();

    const sessionData = {
      id: userData.id ? userData.id.toString() : `github-${Date.now()}`,
      username: userData.login || 'GitHub User',
      email: userData.email || '',
      image: userData.avatar_url || '',
      provider: 'github',
    };

    setSessionCookie(res, sessionData);
    res.writeHead(302, { Location: '/pagerouter?loginSuccess=true' });
    res.end();
  } catch (err) {
    console.error('GitHub OAuth error:', err);
    res.writeHead(302, { Location: '/api/auth/mock?provider=github' });
    res.end();
  }
}
