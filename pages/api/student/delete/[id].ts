import { type NextApiRequest, type NextApiResponse } from "next";
import createClient from "@/utils/supabase/api";


const deleteStudent = async (req: NextApiRequest, res: NextApiResponse) => {
    if (req.method !== 'DELETE')
        return res.status(405).json({ error: "Method not allowed"})

    const { id } = req.query;

    if (typeof id !== 'string')
        return res.status(400).json({ error: 'Invalid id' })

    const supabase = createClient(req, res)

    const { data, error } = await supabase.from('students').delete().eq('id', id)

    if (error) return res.status(500).json({error: error.message})

    return res.status(200).json(data)


}

export default deleteStudent;