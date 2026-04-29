import React, { useEffect, useState } from 'react';
import {  useSelector } from 'react-redux';
import { useRouter } from 'next/router';

import { Box, Button, Typography, Drawer } from '@mui/material';
import SchoolIcon from '@mui/icons-material/School';
import LogoutIcon from '@mui/icons-material/Logout';

import { RootState } from '@/redux/store';
import supabase from '@/utils/supabase/supabaseBrowserClient';
import { useGetProfileQuery } from '@/redux/authApi';

interface SidebarProps {
    open: boolean;
    onClose: () => void;
    variant?: "permanent" | "temporary"
}

const Sidebar: React.FC<SidebarProps> = ({open, onClose, variant="permanent"}) => {
    const username = useSelector((state: RootState) => state.auth.user?.username);
    const router = useRouter();
    const [ file, setFile ] = useState<File | null>(null)

    const { data: profile, error: profileError, isLoading: profileLoading } = useGetProfileQuery();

    const [ profileUrl, setProfileUrl ] = useState<string | null>("https://i.pravatar.cc/150?img=1");


    const handleLogout = async () => {
        const { error } = await supabase.auth.signOut()

        if (error) {
            console.log("error: ", error)
            return
        }

        router.push('/signin')
    };

    
    const handleUploadImage = async (e: React.ChangeEvent<HTMLInputElement>) => {

        try {
            const file =  e.target.files?.[0]

            if (file === null) return
            setFile(file!)

            // const { data: user, error } = await supabase.auth.getSession()
            
            // if (error) {
            //     throw error
            // }


            const extension = file?.name.split('.').pop()

            console.log("profile: ", profile)

            const filePath = `${profile?.id}/avatar.${extension}`


            const { data: uploadedFile, error: uploadedError } = await supabase.storage.from('avatar').upload(filePath, file!, {
                upsert: true
            })


            if (uploadedError) throw uploadedError

            const { data: pubUrl } = await supabase.storage.from('avatar').getPublicUrl(filePath)

            const { data: students, error: updateError } = await supabase.from('students')
                .update({avatar: filePath})
                .eq('id', profile?.id)
                .select()
            
            console.log("updateError: ", updateError)

            if (pubUrl) {
                setProfileUrl(pubUrl.publicUrl)
            }

        } catch (error) {
            console.log("error: ", error)
        }

    }

    // useEffect(() => {
    //     const fetchData = async () => {
            // try {
            //     const { data: { session }} = await supabase.auth.getSession();
            //     console.log("useData: ", session)

            //     // console.log("useError: ",  userError)

            //     const { data, error: fetchError } = await supabase.from('students').select().eq('id', session?.user.id)
                
            //     if (fetchError) throw fetchError

            //     console.log("avatar:", data[0].avatar)
            //     const { data: pubUrl } = await supabase.storage.from('avatar').getPublicUrl(data[0].avatar)

            //     setProfileUrl(pubUrl.publicUrl)


            // } catch (error) {
            //     console.log("error: ", error)
            // }

    //         const res = await fetch('/api/auth/getProfile', {
    //             method: 'GET',
    //         })

    //         const user = await res.json()

    //         console.log("res: ", user)
    //     }

    //     fetchData()
    // }, [])

    useEffect(() => {
        if (profile?.avatar) {
            const { data } = supabase.storage
            .from('avatar')
            .getPublicUrl(profile.avatar);
            setProfileUrl(data.publicUrl);
        }
    }, [profile]);


  return (
    <Drawer
        variant={variant}
        open={open}
        onClose={onClose}
        sx={{
        "& .MuiDrawer-paper": {
          width: 240,
          boxSizing: "border-box",
        },
      }}
    >
        <Box sx={{
            height: '100vh',
            backgroundColor: '#F2EAE1',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            paddingTop: '50px',
            paddingLeft: '20px',
            paddingRight: '20px'
        }}>
            <Box sx={{
                display: 'flex',
                flexDirection: 'column',
                gap: '20px'
            }}>
                <Typography variant="h6" sx={{fontWeight: "bold"}}>CRUD OPERATIONS</Typography>
                <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    {/* <Image
                        src="https://i.pravatar.cc/150?img=1"
                        width={80}
                        height={890}
                        alt="Profile"
                        style={{ borderRadius: '50%', marginBottom: '10px' }}
                    /> */}
                    <Box
                        component="img"
                        src={profileUrl!}
                        alt="profile"
                        sx={{ width: 80, height: 80, borderRadius: '50%' }}
                    />
                    <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                        {username||  'User'}
                    </Typography>
                    <Typography variant="h5" gutterBottom>
                        Upload File
                    </Typography>

                   <Button
                        variant="contained"
                        component="label"     // <-- key part
                        color="primary"
                        sx={{ mt: 3 }}
                    >
                    Upload
                    <input
                        type="file"
                        hidden
                        onChange={handleUploadImage}
                    />
                    </Button>

                    {file && (
                    <Typography variant="body2" sx={{ mt: 1 }}>
                        Selected: {file.name}
                    </Typography>
                    )}

                    {/* <Button
                        variant="contained"
                        color="primary"
                        onClick={handleUploadImage}
                        sx={{ mt: 3 }}
                        disabled={!file}
                    >
                    Upload
                    </Button> */}
                    <Typography variant="body2" color="gray" sx={{ color: "#FEAF00" }}>Admin</Typography>
                </Box>
                <Button fullWidth sx={{ marginTop: '20px', color: '#000', textAlign: 'center', backgroundColor: "#FEAF00"}} startIcon={<SchoolIcon />}>
                    Students
                </Button>
            </Box>        
            <Button
                fullWidth
                sx={{ marginTop: '10px', color: '#000', textAlign: 'left' }} startIcon={<LogoutIcon />}
                onClick={handleLogout}
            >
                Logout
            </Button>
        </Box>
    </Drawer>

  );
};

export default Sidebar;
