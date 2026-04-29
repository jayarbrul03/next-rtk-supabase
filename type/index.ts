export interface Student {
    id: string,
    name?: {
        firstname: string;
        lastname: string;
    },
    email: string,
    phone?: string,
    enrollNumber?: string;
    dateOfAdmission?: string;
    username?: string;
    password?: string;
    avatar?: string;
}

export interface User {
    id: string,
    email: string,    
}

export interface AuthResponse {
  user: Student;
  token: string;
}

export interface AuthState {
  user: Student | null;
}

export interface LoginCredentials {
  email: string;
  password?: string;
}

export interface SignupCredentials {
  username: string;
  email: string;
  password: string;
}

export interface SignUpPayload {
  email: string;
  password: string;
}

export interface SignInPayload {
  email: string;
  password: string;
}

export interface Message {
  id: string;
  username: string;
  context: string;
  created_at: string
}

export interface PrivateChat {
  id: string;
  user1: string; // user ID
  user2: string; // user ID
  created_at: string;
}

export interface PrivateMessage {
  id: string;
  chat_id: string; // ID of the private chat
  sender_id: string; // user ID of sender
  content: string;
  created_at: string;
}


