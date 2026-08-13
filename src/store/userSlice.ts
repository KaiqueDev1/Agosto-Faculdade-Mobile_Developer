import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    isAutenthicated: false,
    userEmail: null,
}

const userSlice = createSlice({
    name: 'user',
    initialState,
    reducers: {
        login: (state, action) => {
            state.isAutenthicated = true;
            state.userEmail = action.payload;
        },
        logout: (state) => {
            state.isAutenthicated = false;
            state.userEmail = null;
        }
    }
})

export const { login, logout } = userSlice.actions;
export default userSlice.reducer;