// import "@/styles/globals.css";
import type { AppProps } from "next/app";
import { Provider } from "react-redux";
import store from "@/redux/store";
import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import createClient from "@/utils/supabase/api";

// const PROTECTED_URL = ['/dashboard']

export default function App({ Component, pageProps }: AppProps) {
  
  // const [ loading, setLoading ] = useState<boolean>(true)
  // const router = useRouter()

  // useEffect(() => {
  //   const checkAuth = async () => {
  //     const supabase = createClient()
  //     if (PROTECTED_URL.some(path => router.pathname.startsWith(path))) {
  //       const { data } = await supabase.auth.getSession();
  //       if (!data.session) router.push('/signin')
  //     }

  //     setLoading(false)
  //   }

  //   checkAuth()
  // }, [ router ])

  // if (loading) return <p className="p-6">Checking authentication...</p>

  return (
    <Provider store={store}>
      <Component {...pageProps} />
    </Provider>
    
  );
}
