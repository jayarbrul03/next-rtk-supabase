import createClient from "@/utils/supabase/api";
import { NextApiRequest, NextApiResponse } from "next";


const sendMessageApi = async (req: NextApiRequest, res: NextApiResponse) => {
    const supabase = createClient(req, res)

    if (req.method !== 'POST') return res.status(405).json({error: 'Not allowed method!'})
    
    const { data: {session} } = await supabase.auth.getSession()

    console.log("session: ", session)

    if (!session) return res.status(401).json({error: 'Not authenticated!'})
    
    const { context } = req.body;

    console.log("context: ", req.body)
    console.log("context: ", context)
    if (!context ) return res.status(400).json({ error: 'Missing content!' })

    const { data, error } = await supabase
        .from('messages')
        .insert([{ username: session.user.email, context: context }])
    
    if (error) return res.status(400).json(error.message)

    return res.status(200).json(data)
}

export default sendMessageApi