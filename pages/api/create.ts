import type { NextApiRequest, NextApiResponse } from "next";
import { createServerClient } from "@supabase/ssr";
import { parse, serialize } from "cookie";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed!" });
  }

  // Parse raw header to include HttpOnly cookies
  const raw = req.headers.cookie ?? "";
  const parsed = parse(raw);

  console.log("raw: ", raw)
  console.log("parsed: ", parsed)

  const supabase = createServerClient(
    process.env.SUPABASE_URL!,
    process.env.SUPABASE_ANON_KEY!,
    {
      cookies: {
        // ✅ Must return string (never undefined)
        getAll() {
          return Object.entries(parsed).map(([name, value]) => ({
            name,
            value: value ?? "", // fallback so it's always string
          }));
        },
        setAll(cookiesToSet) {
          const existing = res.getHeader("Set-Cookie");
          const newCookies = cookiesToSet.map(({ name, value, options }) =>
            serialize(name, value, options)
          );
          res.setHeader(
            "Set-Cookie",
            existing
              ? ([] as string[]).concat(existing as string[], newCookies)
              : newCookies
          );
        },
      },
    }
  );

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
  if (error) return res.status(500).json({ error: error.message });

  return res.status(200).json({ success: true });
}
