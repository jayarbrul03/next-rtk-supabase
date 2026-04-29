import React from 'react';
import {  Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, IconButton, Box, CircularProgress, Typography } from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import Link from 'next/link';
import { Student } from '@/type';


interface StudentTableProps {
  students: Student[];
  loading: boolean;
  // error: string | undefined;
  onDelete: (studentId: Student) => void
}

const StudentTable: React.FC<StudentTableProps> = ({ students, onDelete, loading }) => {

  return (
    <TableContainer component={Paper} sx={{ backgroundColor: '#f5f5f5', padding: '20px'}}>
      <Table sx={{ border: 'none' }}>
        <TableHead>
          <TableRow>
            <TableCell sx={{ border: 'none' }}></TableCell>
            <TableCell sx={{ border: 'none' }}>Name</TableCell>
            <TableCell sx={{ border: 'none' }}>Email</TableCell>
            <TableCell sx={{ border: 'none' }}>Phone</TableCell>
            <TableCell sx={{ border: 'none' }}>Enroll Number</TableCell>
            <TableCell sx={{ border: 'none' }}>Date of Admission</TableCell>
            <TableCell sx={{ border: 'none' }}>Actions</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>

          {loading ? (
            <TableRow>
              <TableCell colSpan={7} align="center" sx={{ border: 'none', py: 4 }}>
                <CircularProgress />
                <Typography variant="body2" sx={{ mt: 1 }}>
                  Loading students...
                </Typography>
              </TableCell>
            </TableRow>
            ) : students.length > 0 ? (
                  students.map((student, index) => (
                    <TableRow
                      key={index}
                      sx={{ backgroundColor: '#fff' }}
                    >
                      <TableCell sx={{ border: 'none', padding: '8px' }}>  
                        <Box
                          component="img"
                          src={
                            student.avatar
                              ? `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/avatar/${student.avatar}`
                              : "https://i.pravatar.cc/150?img=1" // fallback placeholder
                          }
                          alt="profile"
                          sx={{ width: 50, height: 50, borderRadius: '10%' }}
                        />
                      </TableCell>
                      <TableCell sx={{ border: 'none', padding: '8px' }}>{student.username}</TableCell>
                      <TableCell sx={{ border: 'none', padding: '8px' }}>{student.email}</TableCell>
                      <TableCell sx={{ border: 'none', padding: '8px' }}>{student.phone}</TableCell>
                      <TableCell sx={{ border: 'none', padding: '8px' }}>{student.enrollNumber}</TableCell>
                      <TableCell sx={{ border: 'none', padding: '8px' }}>{student.dateOfAdmission}</TableCell>
                      <TableCell sx={{ border: 'none', padding: '8px' }}>
                        <IconButton>
                          <Link href={`/dashboard/detail/${student.id}`}>
                            <EditIcon />
                          </Link>
                        </IconButton>
                        <IconButton onClick={() => onDelete(student)}>
                          <DeleteIcon />
                        </IconButton>
                      </TableCell>
                    </TableRow>
                  )
                ) 
            ) : (
            <TableRow>
              <TableCell colSpan={7} align="center" sx={{ border: 'none', py: 4 }}>
                <Typography variant="body2" color="text.secondary">
                  No students found
                </Typography>
              </TableCell>
            </TableRow>
            )
          }          
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default StudentTable;
