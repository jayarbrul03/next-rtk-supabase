import { useEffect } from 'react'
import { useRouter } from 'next/router'
import supabase from '@/utils/supabase/supabaseBrowserClient'

export default function AuthCallback() {

  const router = useRouter()


  useEffect(() => {
    const handleSession = async () => {
      const { data: { session }, error } = await supabase.auth.getSession()
      if (error) console.error('Session error:', error)
      if (session) router.replace('/dashboard')
      else router.replace('/signin')
    }
    handleSession()
  }, [router])

  return <p>Loading...</p>
}
