import { configureStore } from "@reduxjs/toolkit";
import coursesReducer from "../reducers/CourseSlice";
// import articlesReducer from "../reducers/ArticleSlice";
import categoriesReducer from "../reducers/CategorieSlice";
import commentsReducer from "../reducers/CommentSlice";
import mastersReducer from "../reducers/MasterSlice";
import usersReducer from "../reducers/UserSlice";
import videosReducer from "../reducers/VideoSlice";
import cartReducer from "../reducers/cartSlice"
// import { apiSlice } from './../api/apiSlice';



export const store = configureStore({
    reducer: {
        courses: coursesReducer,
        // articles:articlesReducer,
        categories: categoriesReducer,
        comments:commentsReducer,
        masters: mastersReducer,
        users:usersReducer,
        videos:videosReducer,
        cart:cartReducer,
        
    }
})