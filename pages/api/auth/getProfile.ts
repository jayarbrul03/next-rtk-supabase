import createClient from "@/utils/supabase/api"
import { NextApiRequest, NextApiResponse } from "next"


const getProfileApi = async (req: NextApiRequest, res: NextApiResponse) => {

    if (req.method !== 'GET') return res.status(405).json({error: 'Method not allowed!'});
    
    const supabase = createClient(req, res);

    const { data: {session}, error } = await supabase.auth.getSession();

    if (error) return res.status(404).json({error: 'Authentication error'});

    const { data: userData, error: userError } = await supabase.from('students').select('*').eq('id', session?.user.id).single();

    if (userError) return res.status(400).json({error: 'Not found user!'});

    return res.status(200).json(userData);
}

export default getProfileApi;