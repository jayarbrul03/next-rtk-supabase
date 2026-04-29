import createClient from '@/utils/supabase/api';
import  { NextApiRequest, NextApiResponse } from 'next';


const privateChat = async (req: NextApiRequest, res: NextApiResponse) => {
    const supabase = createClient(req, res)
    const { data: {session} } = await supabase.auth.getSession()

    if (!session) return res.status(401).json({error: "Not authenticated!"})

    if (req.method === 'GET') {
        const { data, error } = await supabase
            .from('private_chats')
            .select('*')
            .or(`user1.eq.${session.user.id},user2.eq.${session.user.id}`)
            .order('created_at', { ascending: true });

        
        if (error) return res.status(400).json({ error: error.message });

        return res.status(200).json(data);
    }

    if (req.method === 'POST') {
        const { other_user_id } = req.body;

        console.log("other_user_id: ", other_user_id)

        if (!other_user_id) return res.status(400).json({ error: 'Missing user id' });

        const orFilter = `and(user1.eq.${session.user.id},user2.eq.${other_user_id}),and(user1.eq.${other_user_id},user2.eq.${session.user.id})`

        const { data: existing } = await supabase
            .from('private_chats')
            .select('*')
            .or(orFilter)
            .single();

            console.log("existing: ", existing)

        if (existing) return res.status(200).json(existing);

        const { data, error } = await supabase
            .from('private_chats')
            .insert([{ user1: session.user.id, user2: other_user_id }])
            .select()
            .single();


        if (error) return res.status(400).json({ error: error.message });
        return res.status(200).json(data);
    }

      return res.status(405).json({ error: 'Method not allowed' });

}

export default privateChat