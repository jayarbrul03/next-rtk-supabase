import createClient from "@/utils/supabase/api";
import { type NextApiRequest, type NextApiResponse } from "next";

const getAllStudents = async (req: NextApiRequest, res: NextApiResponse) => {
    
    const supabase = createClient(req, res);

    const { data, error } = await supabase.from('students').select('*');

    if (error || !data) return res.status(500).json('Failed to get all students');
    
    return res.status(200).json(data);
}

export default getAllStudents;