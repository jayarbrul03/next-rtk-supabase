import React, { ReactNode } from "react";

import { Box, CircularProgress, Typography } from "@mui/material";

interface DetailCardProps {
    icon: ReactNode,
    subtitle: string,
    title: string,
    color: string,
    children?: ReactNode,
    loading?: boolean
}

const DetailCard: React.FC<DetailCardProps> = ({ icon, subtitle, title, color, children, loading}) => {
    return (
        <Box sx={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                backgroundColor: `${color}`,
                padding: "20px",
                borderRadius: "10px",
                width: "255px"
            }}>
            <Box>
                {icon}
                { loading ? <CircularProgress size={20} /> : <Typography sx={{ fontSize: "14px" }}>{subtitle}</Typography>}
            </Box>            
            <Box sx={{ textAlign: "right" }}>
                <Typography sx={{ fontSize: "30px", fontWeight: "bold" }}>{title}</Typography>      
            </Box>
            {children}
        </Box>
    )
}

export default DetailCard