export default function handler(req, res) {
  const clientId = process.env.GITHUB_CLIENT_ID;
  if (!clientId) {
    // Self-healing fallback if client ID is missing
    res.writeHead(302, { Location: '/api/auth/mock?provider=github' });
    res.end();
    return;
  }
  const redirectUri = `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/api/auth/github/callback`;
  const url = `https://github.com/login/oauth/authorize?client_id=${clientId}&redirect_uri=${encodeURIComponent(redirectUri)}&scope=user:email`;
  res.writeHead(302, { Location: url });
  res.end();
}
