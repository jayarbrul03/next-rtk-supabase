import createClient from "@/utils/supabase/api"
import { type NextApiRequest, type NextApiResponse } from "next"

const getOneStudentById = async (req: NextApiRequest, res: NextApiResponse) => {
    try {
        
        const supabase = createClient(req, res)

        const { id } = req.query;

        const { data, error } = await supabase.from('students').select('*').eq('id', id).single()

        if (error) throw error

        return res.status(200).json(data)

    } catch (error) {

        return res.status(500).json({ error, message: "Faild to get student" })
        
    }

}

export default getOneStudentById;
