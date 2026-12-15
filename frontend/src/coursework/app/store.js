import { configureStore } from "@reduxjs/toolkit";
import newsReducer from '../features/news/newsSlice.js'
import authReducer from '../features/auth/authSlice.js';


const store = configureStore({
    reducer: {
        news: newsReducer,
        auth: authReducer
    }
});

export default store;