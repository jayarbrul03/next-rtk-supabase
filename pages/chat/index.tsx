import React, { useState, useEffect, useRef } from 'react';
import { Box, Button, Input, Typography, Avatar } from '@mui/material';
import Layout from '@/components/Layout/Chat/Layout';
import supabase from '@/utils/supabase/supabaseBrowserClient';
import {
  useGetPrivateMessagesQuery,
  useSendPrivateMessageMutation,
  useCreatePrivateChatMutation
} from '@/redux/chatApi';
import { useGetStudentsQuery } from '@/redux/studentApi'
import { Student, PrivateChat, PrivateMessage } from '@/type';
import createClient from '@/utils/supabase/api';
import { GetServerSideProps } from 'next';

export const GetServeSideProps: GetServerSideProps = async ({ req, res }) => {

    const supabase = createClient(req, res)
    const { data } = await supabase.auth.getUser ()

    console.log("session---:", data.user)

    if (!data) {
        return { redirect: { destination: '/signin', permanent: false } }
    }

    return { props: { user: { id: data.user?.id, email: data.user?.email } } }

}

interface ChatPageProps {
  user: { id: string; email: string };
}


const ChatPage: React.FC<ChatPageProps> = ({ user }) => {
  const { data: users } = useGetStudentsQuery();
  const [currentChat, setCurrentChat] = useState<PrivateChat | null>(null);
  const [input, setInput] = useState('');
  const [typingUser, setTypingUser] = useState<string | null>(null)
  const typingTimeoutRef = useRef<NodeJS.Timeout | null>(null)
  const stopTimeoutRef = useRef<NodeJS.Timeout | null>(null)


  const [createChat] = useCreatePrivateChatMutation();
  const [sendMessage] = useSendPrivateMessageMutation();

  const { data: messages, refetch } = useGetPrivateMessagesQuery(currentChat?.id ?? '', { skip: !currentChat });

  const openPrivateChat = async (user: Student) => {
    const chat = await createChat({ other_user_id: user.id }).unwrap();
    setCurrentChat(chat);
  };

  const handleSendMessage = async () => {
    if (!currentChat || !input) return;
    await sendMessage({ chat_id: currentChat.id, content: input });
    setInput('');
    sendTyping()
  };


  const sendTyping = () => {
    if (!currentChat) return
    

    supabase.channel(`pm-boradcast-${currentChat.id}`).send({
      type: 'broadcast',
      event: 'typing',
      payload: { userId: user?.id, username: user?.email }
    }).then((res) => console.log("response: ", res))


    if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);
    typingTimeoutRef.current = setTimeout(() => sendStopTyping(), 2000);
  }

  const sendStopTyping = () => {
    if (!currentChat) return
    supabase.channel(`pm-boradcast-${currentChat.id}`).send({
      type: 'broadcast',
      event: 'stop_typing',
      payload: { userId: user?.id }
    })
  }

 
useEffect(() => {
  if (!currentChat) return;

  const channel = supabase
    .channel(`private-chat-${currentChat.id}`)
    .on(
      'postgres_changes',
      { event: 'INSERT', schema: 'public', table: 'private_messages', filter: `chat_id=eq.${currentChat.id}` },
      () => {
        refetch(); 
      }
    )
    .subscribe();

    const broadcast_channel = supabase.channel(`pm-boradcast-${currentChat.id}`, {config: {broadcast: { self: true}}})
      .on('broadcast', { event: 'typing' }, ({payload}) => {
        console.log("payload: ", payload)
        if (payload.userId !== user?.id) {
          setTypingUser(payload.username);
          if (stopTimeoutRef.current) clearTimeout(stopTimeoutRef.current);
          stopTimeoutRef.current = setTimeout(() => setTypingUser(null), 3000);
        }
      })
      .on('broadcast',  { event: 'stop_typing' }, ({ payload }) => {
        if (payload.userId !== user?.id) setTypingUser(null);
      })
      .subscribe((status) => console.log("status:", status))

    console.log("broadcast_channel: ", broadcast_channel)

  return () => {
    supabase.removeChannel(channel);
    supabase.removeChannel(broadcast_channel)
  };
}, [currentChat, refetch, user?.id]);

  return (
    <Layout>
      <Box sx={{ display: 'flex', height: '100vh' }}>
        <Box sx={{ width: 250, borderRight: '1px solid #ccc', p: 2, overflowY: 'auto' }}>
          <Typography variant="h6">Users</Typography>
          {users?.map(user => (
            <Box
              key={user.id}
              sx={{ display: 'flex', alignItems: 'center', gap: 1, my: 1, cursor: 'pointer' }}
              onClick={() => openPrivateChat(user)}
            >
              <Avatar src={user.avatar}>{user.username?.[0]}</Avatar>
              <Typography>{user.username || user.email}</Typography>
            </Box>
          ))}
        </Box>

        <Box sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', p: 2 }}>
          <Box sx={{ flexGrow: 1, overflowY: 'auto', mb: 1 }}>
            {messages?.map((msg: PrivateMessage) => {
              const isMe = msg.sender_id === user?.id;
              return (
                <Box
                  key={msg.id}
                  sx={{
                    display: 'flex',
                    justifyContent: isMe ? 'flex-end' : 'flex-start',
                    mb: 1,
                  }}
                >
                  <Box
                    sx={{
                      maxWidth: '70%',
                      px: 2,
                      py: 1,
                      borderRadius: 2,
                      bgcolor: isMe ? 'primary.main' : 'grey.300',
                      color: isMe ? 'white' : 'black',
                    }}
                  >
                    <Typography variant="body2">
                      {msg.content}
                    </Typography>
                  </Box>
                </Box>
              );
            })}
          </Box>

          {typingUser && (
            <Typography variant="body2" sx={{ mb: 1, color: 'gray' }}>
              {typingUser} is typing...
            </Typography>
          )}

          <Box sx={{ display: 'flex', gap: 1 }}>
            <Input
              fullWidth
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type a message..."
              onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
            />
            <Button variant="contained" onClick={handleSendMessage}>Send</Button>
          </Box>
        </Box>
      </Box>
    </Layout>
  );
};

export default ChatPage;
