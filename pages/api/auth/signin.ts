import type { NextApiRequest, NextApiResponse } from 'next'
import createClient  from '@/utils/supabase/api'

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') return res.status(405).end()

  const { email, password } = req.body
  const supabase = createClient(req, res)

  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password
  })

  if (error) return res.status(401).json({ error: error.message })
  return res.status(200).json({ user: data.user })
}
