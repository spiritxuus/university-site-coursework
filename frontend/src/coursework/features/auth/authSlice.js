import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    authenticated: false,
    username: null,
    csrfToken: null,
    checked: false,
};

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        setAuthData(state, action) {
        state.authenticated = action.payload.authenticated;
        state.username = action.payload.username;
        state.csrfToken = action.payload.csrfToken;
        },

        setAuthChecked(state, action) {
                state.checked = action.payload;
        }
    }
});

export const { setAuthData, setAuthChecked } = authSlice.actions;
export const selectAuthenticated = state => state.auth.authenticated;
export const selectUsername = state => state.auth.username;
export const selectCsrfToken = state => state.auth.csrfToken;
export const selectAuthChecked = state => state.auth.checked;
export default authSlice.reducer;