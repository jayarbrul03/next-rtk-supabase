import createClient from "@/utils/supabase/api";
import { NextApiRequest, NextApiResponse } from "next";

const signupApi = async (req: NextApiRequest, res: NextApiResponse) => {
    if (req.method !== 'POST') return res.status(405).json({error: 'Method not allowed'})
    
    const supabase = createClient(req, res);

    const { email, password } = req.body;
    
    if (!email || !password) {
        return res.status(400).json({ error: "All fields are required!" });
    }

    const { data, error } = await supabase.auth.signUp({
        email, password
    });

    if (error) return res.status(500).json({error});

    return res.status(200).json(data);    

}

export default signupApi