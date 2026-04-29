import { SignInPayload, SignUpPayload, Student, User } from "@/type";
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const authApi = createApi({
    reducerPath: 'authApi',
    baseQuery: fetchBaseQuery({baseUrl: '/api/auth'}),
    tagTypes: ['user'],
    endpoints: (builder) => ({
    signIn: builder.mutation<SignInPayload, Partial<User>>({
        query: (user) => ({
            url: '/signin',
            method: 'POST',
            body: user,
        }),
        invalidatesTags: ['user'],
    }),
    signUp: builder.mutation<SignUpPayload, Partial<User>>({
        query: (user) => ({
            url: '/signup',
            method: 'POST',
            body: user,
        }),
        invalidatesTags: ['user'],

    }),
    getProfile: builder.query<Student, void>({
        query: () => ({
            url: '/getProfile',
            method: 'GET'
        }),
        providesTags: ['user']
    })
}),

})

export const { useSignInMutation, useGetProfileQuery } = authApi;
