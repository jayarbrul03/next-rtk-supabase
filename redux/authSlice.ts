import { createSlice, PayloadAction } from "@reduxjs/toolkit";

import { AuthState, Student } from "@/type";

const initialState: AuthState = {
    user: null
}

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        setCredentials(
            state,
            action: PayloadAction<{user: Student}>
        ) {
            state.user = action.payload.user;
        },
        logOut(state) {
            state.user = null;
        }
        },
    },
);

export const { setCredentials, logOut } = authSlice.actions;

export default authSlice.reducer;
