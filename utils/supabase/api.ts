// utils/supabase/server.ts
import { createServerClient } from '@supabase/ssr'
import type { IncomingMessage, ServerResponse } from 'http'
import type { NextApiRequest, NextApiResponse } from 'next'

export default function createClient(
  req: NextApiRequest | IncomingMessage & { cookies: Partial<Record<string, string>> },
  res: NextApiResponse | ServerResponse
) {
  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          // Works for both API Routes and GSSP
          const cookies = (req).cookies ?? {}
          return Object.keys(cookies).map((name) => ({
            name,
            value: cookies[name] ?? '',
          }))
        },
        setAll(cookiesToSet) {
          res.setHeader(
            'Set-Cookie',
            cookiesToSet.map(({ name, value, options }) =>
              `${name}=${value}; Path=${options.path}; HttpOnly; Secure; SameSite=Lax`
            )
          )
        },
      },
    }
  )
}
