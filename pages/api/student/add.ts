import createClient from "@/utils/supabase/api";
import { type NextApiRequest, type NextApiResponse } from "next";

const addStudent = async (req: NextApiRequest, res: NextApiResponse) => {
    if (req.method !== "POST") {
        return res.status(405).json({ error: "Method not allowed!" });
    }

    const supabase = createClient(req, res)


    const { email, username, password } = req.body;
    if (!email || !username || !password) {
        return res.status(400).json({ error: "All fields are required!" });
    }

    const {
        data: { user },
        error: userError,
    } = await supabase.auth.getUser();

    if (userError || !user) {
        return res.status(401).json({ error: "Not authenticated" });
    }

    const { error } = await supabase.from("students").insert([{ email, username }]);

    console.log("create error:", error)

    if (error) return res.status(500).json({ error: error.message });

    return res.status(200).json({ success: true });
}

export default addStudent