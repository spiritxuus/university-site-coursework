import { createSlice } from '@reduxjs/toolkit'


const initialState = {
    items: [],
    status: 'idle',
    error: null
}

const newsSlice = createSlice({
    name: 'news',
    initialState,
    reducers: {
        newsLoadingStarted(state) {
            state.status = 'loading',
            state.error = null;
        },

        newsRecieved(state, action) {
            state.items = action.payload;
            state.status = 'succeeded';
            state.error = null;
        },

        newsLoadingFailed(state, action) {
            state.status = 'failed';
            state.error = action.payload;
        }
    }
})

export const {
    newsLoadingStarted,
    newsRecieved,
    newsLoadingFailed
} = newsSlice.actions;

export const selectNewsItems = (state) => state.news.items;
export const selectNewsStatus = (state) => state.news.status;
export const selectNewsError = (state) => state.news.error;

export default newsSlice.reducer;