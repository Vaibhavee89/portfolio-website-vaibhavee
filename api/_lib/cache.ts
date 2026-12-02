import type { VercelRequest, VercelResponse } from '@vercel/node';

// Public GET responses are cached at Vercel's CDN so repeat visitors don't pay
// for a serverless cold start + database round trip. Short s-maxage keeps admin
// edits visible quickly; stale-while-revalidate hides the refresh latency.
// Requests carrying an admin session cookie are never cached.
export function setPublicCache(req: VercelRequest, res: VercelResponse) {
  if ((req.headers.cookie || '').includes('admin_session=')) {
    res.setHeader('Cache-Control', 'private, no-store');
    return;
  }
  res.setHeader('Cache-Control', 'public, s-maxage=30, stale-while-revalidate=300');
}
