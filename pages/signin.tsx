import React, { useState} from "react";

import { Container, Box, Typography,  Link, Button } from "@mui/material";
import { useRouter } from "next/router";

import CustomButton from "@/components/Button";
import Card from "@/components/Card";
import TextInput from "@/components/TextInput";

const SignInPage = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isLoading, setIsLoading] = useState<boolean>(false)

    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true)
        
        try {

            const res = await fetch('/api/auth/signin', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password }),
            })

            if (res.ok) {
                router.push('/dashboard')
            } else {
                const { error } = await res.json()
                throw error
            }


        } catch (error) {
            console.log("error: ", error)
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <Box sx={{height: "100vh", display: "flex", alignItems: "center", background: 'linear-gradient(to left, #f9d423, #ec926bff)'}}>
            <Container
                maxWidth="xs"
            >
                <Card
                    title="CRUD OPERATION"
                    subtitle="Sign In"
                    detail="Enter Your credentials to access your account">

                    <form onSubmit={handleSubmit}>
                        <TextInput
                            label="Email"
                            placeholder="Enter your email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                        <TextInput
                            label="Password"
                            placeholder="Enter your password"
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                        {isLoading ? <CustomButton label='LOGIN...' type='submit' /> : <CustomButton label='LOGIN' type='submit' />}\
                        <Button>
                            <Typography>
                                Google Signin
                            </Typography>
                        </Button>
                        <Box>
                            <Typography variant="body2" sx={{marginTop: 2, display: "flex", justifyContent: "center"}}>
                                Don&apos;t have an account
                                <Link href="/signup" underline="hover">
                                    Register
                                </Link>
                            </Typography>
                        </Box>
                        
                    </form>
                </Card>
            </Container >    
        </Box>
    );
}

export default SignInPage;