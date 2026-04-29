import { Message, PrivateChat, PrivateMessage } from "@/type";
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const chatApi = createApi({
    reducerPath: 'chatApi',
    baseQuery: fetchBaseQuery({baseUrl: '/api/chat'}),
    tagTypes: ['Users', 'Chats', 'Messages'],
    endpoints: (builder) => ({
        sendMessage: builder.mutation<Message, Partial<Message>>({
            query: (message) => ({
                url: '/sendMessage',
                method: 'POST',
                body: message,
            }),
            invalidatesTags: ['Chats'],
        }),
        getPrivateChats: builder.query<PrivateChat[], void>({
            query: () => '/privateChats',
            providesTags: ['Chats']
        }),
        getPrivateMessages: builder.query<PrivateMessage[], string>({
            query: (chat_id) => `/privateMessages?chat_id=${chat_id}`,
            providesTags: ['Messages']
        }),
        sendPrivateMessage: builder.mutation<PrivateMessage, Partial<PrivateMessage>>({
            query: (body) => ({
                url: '/privateMessages',
                method: 'POST',
                body
            }),
            invalidatesTags: ['Messages']
        }),
        createPrivateChat: builder.mutation<PrivateChat, { other_user_id: string }>({
            query: (body) => ({
                url: '/privateChats',
                method: 'POST',
                body
            }),
            invalidatesTags: ['Chats', 'Messages']
        })
    }),

})

export const {
    useSendMessageMutation,
    useGetPrivateChatsQuery,
    useGetPrivateMessagesQuery,
    useSendPrivateMessageMutation,
    useCreatePrivateChatMutation
} = chatApi;
