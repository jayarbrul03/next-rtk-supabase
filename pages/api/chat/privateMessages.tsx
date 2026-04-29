import { NextApiRequest, NextApiResponse } from 'next';
import createClient from '@/utils/supabase/api';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const supabase = createClient(req, res);
  const { data: { session } } = await supabase.auth.getSession();
  if (!session) return res.status(401).json({ error: 'Not authenticated' });

  if (req.method === 'GET') {
    const { chat_id } = req.query;

    if (!chat_id || typeof chat_id !== 'string') return res.status(400).json({ error: 'Missing chat_id' });

    const { data, error } = await supabase
      .from('private_messages')
      .select('*')
      .eq('chat_id', chat_id)
      .order('created_at', { ascending: true });

    if (error) return res.status(400).json({ error: error.message });
    return res.status(200).json(data);
  }

  if (req.method === 'POST') {
    const { chat_id, content } = req.body;

    if (!chat_id || !content) return res.status(400).json({ error: 'Missing fields' });

    const { data, error } = await supabase
      .from('private_messages')
      .insert([{ chat_id, content, sender_id: session.user.id }])
      .select()
      .single();

    if (error) return res.status(400).json({ error: error.message });
    return res.status(200).json(data);
  }

  return res.status(405).json({ error: 'Method not allowed' });
}
