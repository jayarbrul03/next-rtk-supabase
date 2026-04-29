import React, { useState } from 'react';
import { Box, Typography, TextField, Divider } from '@mui/material';

import Layout from "@/components/Layout/Layout";
import StudentTable from "@/components/StudentTable";

import { areFieldsFilled, validateEmail } from '@/utils/validation';

import Button from '@/components/Button';
import TextInput from '@/components/TextInput';
import { CustomDialogTitle as DialogTitle } from '@/components/Dialog/DialogTitle'
import { CustomDialogContent as DialogContent } from '@/components/Dialog/DialogContent'
import { CustomDialogActions as DialogActions } from '@/components/Dialog/DialogActions'
import { CustomDialog as Dialog } from '@/components/Dialog';
import ConfirmDialog from '@/components/ConfirmDialog';
import { Student } from '@/type';
import { GetServerSideProps } from 'next';
import createClient from '@/utils/supabase/api';
import { useDeleteStudentMutation, useGetStudentsQuery } from '@/redux/studentApi';

export const GetServeSideProps: GetServerSideProps = async ({ req, res }) => {

    const supabase = createClient(req, res)
    const { data: { session } } = await supabase.auth.getSession()

    console.log("session---:", session)

    if (!session) {
        return { redirect: { destination: '/signin', permanent: false } }
    }

    return { props: { user: session.user } }

}

const DashboardPage: React.FC = () => {

    const [searchItem, setSearchItem] = useState<string>('');
    const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
    const [isDelModalOpen, setIsDelModalOpen] = useState<boolean>(false);
    const [studentToDelete, setStudentToDelete] = useState<Student>();
    const [newStudent, setNewStudent] = useState({
        email: '',
        password: '',
        username: '',
    })
    const [createError, setCreateError] = useState('');

    const { data: students = [], isLoading: loadingStudent } = useGetStudentsQuery()
    const [ deleteStudent ] = useDeleteStudentMutation();


    const openModal = () => setIsModalOpen(true);
    const closeModal = () => setIsModalOpen(false);

    const openDelModal = () => setIsDelModalOpen(true);
    const closeDelModal = () =>  setIsDelModalOpen(false);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setNewStudent(prevState => ({
        ...prevState,
        [name]: value
        }));
    };

    const handleDeletClick = (student: Student) => {
        setStudentToDelete(student);
        openDelModal();
    }

    const handleDeleteConfirm = async () => {

        if (studentToDelete) {
            try {
                await deleteStudent(studentToDelete.id.toString());
                setIsDelModalOpen(false);
            } catch (error) {
                console.log('delete error: ', error)
                setIsDelModalOpen(false)
            }
        }

    } 

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!areFieldsFilled(newStudent)) {
            setCreateError('All fields are required')
            return;
        }

        if (!validateEmail(newStudent.email)) {
            setCreateError('Please enter a valid email address');
            return;
        }

        try {
            
            await fetch("/api/student/add", {
                method: "POST",
                body: JSON.stringify(newStudent),
                headers: { "Content-Type": "application/json" },
            });

            closeModal();
            setNewStudent({
                email: '',
                password: '',
                username: '',
            })            

        } catch (error) {
            console.log("Add error: ", error)
            closeModal();
        }

    }


    const handleSearch = () => {
        if (searchItem) {
            const filterdStudents = students.filter((student) => 
                student.username?.toLocaleLowerCase().includes(searchItem.toLocaleLowerCase()) 
            )

            return filterdStudents;
        }

        return students;
    }

    const filteredStudents = handleSearch();

 
    return (
        <Layout>            
            <Box sx={{
                    padding: '20px',
                    display: 'flex',
                    justifyContent: 'right',
                    alignItems: 'center'
                }}
            >
                <TextField
                    label="Search..."
                    variant="outlined"
                    size="small"
                    value={searchItem}
                    onChange={(e) => setSearchItem(e.target.value)}
                    sx={{ width: '200px' }}
                />
            </Box>
            <Box sx={{  backgroundColor: '#f5f5f5ff'}}>
                <Box  sx={{
                        display: 'flex',    
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        padding: '20px',
                        paddingBottom: '20px',
                    }}
                >
                    <Typography sx={{fontSize: '22px', fontWeight: 'bold'}}>Students list</Typography>
                    <Box>
                        <Button
                            label='ADD NEW STUDENT'
                            onClick={openModal}
                        /> 
                    </Box>

                </Box>
                
                <Divider sx={{ margin: '0 20px', borderColor: '#E5E5E5', height: '0px' }} />

                 <StudentTable
                    students={filteredStudents}
                    loading={loadingStudent}
                    onDelete={handleDeletClick}
                />
            </Box>

            <Dialog open={isModalOpen}>
                <DialogTitle title='Create a new student' />
                <DialogContent error={createError}>                    
                    <form onSubmit={handleSubmit}>                        
                        <TextInput
                            label="Email"
                            name="email"
                            value={newStudent.email}
                            onChange={handleInputChange}
                        />
                        <TextInput
                            label="password"
                            name="password"
                            type='password'
                            value={newStudent.password}
                            onChange={handleInputChange}
                        />
                        <TextInput
                            label="username"
                            name="username"
                            value={newStudent.username}
                            onChange={handleInputChange}
                        />
                    </form>
                </DialogContent>
                <DialogActions>
                    <Button
                        label='SAVE'
                        onClick={handleSubmit}
                    />
                </DialogActions>
            </Dialog>

            <ConfirmDialog
                open={isDelModalOpen}
                onClose={closeDelModal}
                onConfirm={handleDeleteConfirm}
                title="Delete Student?"
                content={studentToDelete? `Are you sure want to delete ${studentToDelete.email}` : ''}
            />

        </Layout>
    )
}

export default DashboardPage;