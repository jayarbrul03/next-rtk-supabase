import { configureStore } from '@reduxjs/toolkit';
import authSlice from './authSlice';
import studentSlice from './studentSlice'
import { studentApi } from './studentApi';
import { authApi } from './authApi';
import { chatApi } from './chatApi';

export const store = configureStore({
  reducer: {
    auth: authSlice,
    students: studentSlice,
    [studentApi.reducerPath]: studentApi.reducer,
    [authApi.reducerPath]: authApi.reducer,
    [chatApi.reducerPath]: chatApi.reducer
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware()
      .concat(studentApi.middleware)
      .concat(authApi.middleware)
      .concat(chatApi.middleware)
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch

export default store