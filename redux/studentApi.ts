import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import Cookies from 'js-cookie';

import { AuthResponse, LoginCredentials, SignupCredentials, Student } from "@/type";
 

export const studentApi = createApi({
    reducerPath: 'studentApi',
    baseQuery: fetchBaseQuery({ baseUrl: '/api/student' }),
    tagTypes: ['Students'],
    endpoints: (builder) => ({         
        getStudents: builder.query<Student[], void>({
            query: () => '/getAll',
            providesTags: ['Students']
        }),
        getStudentById: builder.query<Student, string>({
            query: (id) => `/getOnebyId/${id}`,
        }),
        addStudent: builder.mutation<Student, Partial<Student>>({
            query: (newStudent) => ({
                url: '/add',
                method: 'POST',
                body: newStudent
            }),
            invalidatesTags: ['Students']
        }),
        updateStudent: builder.mutation<Student, {id: number; data: Partial<Student>}>({
            query: ({id, data}) => ({
                url: `users/${id}`,
                method: 'PUT',
                body: data
            }),
            invalidatesTags: ['Students']
        }),
        deleteStudent: builder.mutation<{ success: boolean; id: string }, string>({
            query: (id) => ({
                url: `/delete/${id}`,
                method: 'DELETE',
            }),
            invalidatesTags: ['Students'], // refetch after delete
        })
    })
})


export const {
    useGetStudentsQuery,
    useGetStudentByIdQuery,
    useAddStudentMutation,
    useUpdateStudentMutation,
    useDeleteStudentMutation,
} = studentApi;