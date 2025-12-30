import { v4 as uuid } from 'uuid';
import kv from '../../../lib/kv';

export default async function handler(req, res) {
  if (req.method !== 'POST')
    return res.status(405).json({ error: 'Method not allowed' });

  const { content, ttl_seconds, max_views } = req.body;

  if (!content || typeof content !== 'string')
    return res.status(400).json({ error: 'Invalid content' });

  if (ttl_seconds && ttl_seconds < 1)
    return res.status(400).json({ error: 'Invalid ttl_seconds' });

  if (max_views && max_views < 1)
    return res.status(400).json({ error: 'Invalid max_views' });

  const id = uuid();
  const now = Date.now();

  const paste = {
    content,
    created_at: now,
    expires_at: ttl_seconds ? now + ttl_seconds * 1000 : null,
    max_views: max_views || null,
    views: 0,
  };

  await kv.set(`paste:${id}`, paste);

  res.status(201).json({
    id,
    url: `${process.env.NEXT_PUBLIC_BASE_URL}/p/${id}`,
  });
}
