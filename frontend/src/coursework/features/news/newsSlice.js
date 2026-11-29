import { createSlice } from '@reduxjs/toolkit'


const initialState = {
    featuredNews: [],
    newsList: [],
    pagination: {
        page: 1,
        perPage: 4,
        totalItems: 0,
        totalPages: 0,
    },
    currentNews: null
};

const newsSlice = createSlice({
    name: 'news',
    initialState,
    reducers: {
        setFeaturedNews(state, action) {
            state.featuredNews = action.payload;
        },

        setNewsList(state, action) {
            state.newsList = action.payload.news;
            state.pagination = action.payload.pagination
        },

        setCurrentNews(state, action) {
            state.currentNews = action.payload;
        },

        clearCurrentNews(state, action){
            state.currentNews = null;
        }
    }
})

export const {
    setFeaturedNews,
    setNewsList,
    setCurrentNews,
    clearCurrentNews
} = newsSlice.actions;

export const selectFeaturedNews = (state) => state.news.featuredNews;
export const selectNewsList = (state) => state.news.newsList;
export const selectNewsPagination = (state) => state.news.pagination;
export const selectCurrentNews = (state) => state.news.currentNews;

export default newsSlice.reducer;