export default function handler(req, res) {
  const clientId = process.env.FACEBOOK_CLIENT_ID;
  if (!clientId) {
    res.writeHead(302, { Location: '/api/auth/mock?provider=facebook' });
    res.end();
    return;
  }
  const redirectUri = `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/api/auth/facebook/callback`;
  const url = `https://www.facebook.com/v12.0/dialog/oauth?client_id=${clientId}&redirect_uri=${encodeURIComponent(redirectUri)}&scope=email`;
  res.writeHead(302, { Location: url });
  res.end();
}
