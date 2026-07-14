import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { toast } from "react-toastify";
import { createCourseComment, deleteCourseComment, editCourseComment, getAllCourseComment } from "../services/commentService";




export const fetchCourseComments = createAsyncThunk("comments/fetchCourseComments", async (courseId) => {
    const response = await getAllCourseComment(courseId);
    return response.data.comments;
})

// export const getSingleCourse=createAsyncThunk("courses/getSingleCourse",async (initialcourseId)=>{
//     const response=await getCourse(initialcourseId);
//     return response.data;

// })

export const createSingleCourseComment = createAsyncThunk("comments/createSingleCourseComment", async (comment) => {
    const response = await createCourseComment(comment);
    return response.data.comment;

})


export const editSingleCourseComment = createAsyncThunk("comments/editSingleCourseComment", async (comment) => {
    const response = await editCourseComment(comment);
    return response.data.comment;
})

export const deleteSingleCourseComment = createAsyncThunk("comments/deleteSingleCourseComment", async (item) => {
    await deleteCourseComment(JSON.parse(item).courseId, JSON.parse(item).commentId);
    return JSON.parse(item).commentId;
})



const initialState = {
    comments: [],

}


const commentsSlice = createSlice({
    name: "comments",
    initialState,
    reducers: {},
    extraReducers: builder => {
        builder
            .addCase(fetchCourseComments.fulfilled, (state, action) => {
                state.comments = action.payload;
            })
            // .addCase(getSingleCourse.fulfilled,(state,action)=>{
            //     const courseIndex= state.courses.findIndex(course=>course.id===action.payload.id);
            //     state.courses[courseIndex]=action.payload;
            // })
            .addCase(createSingleCourseComment.fulfilled, (state, action) => {
                state.comments.push(action.payload);
                toast.success("نظر شما با موفقیت ثبت شد")
            })
            .addCase(createSingleCourseComment.rejected, (state, action) => {
                toast.error("ثبت نظر شما با مشکل مواجه شده است")
            })
            .addCase(editSingleCourseComment.fulfilled, (state, action) => {
                const commentIndex = state.comments.findIndex(comment => comment._id === action.payload._id);
                state.comments[commentIndex] = action.payload;
                toast.success("نظر شما با موفقیت ویرایش شد")
            })
            .addCase(editSingleCourseComment.rejected, (state, action) => {
                toast.error("ویرایش نظر شما با مشکل مواجه شده است")
            })
            .addCase(deleteSingleCourseComment.fulfilled, (state, action) => {
                state.comments = state.comments.filter(comment => comment._id !== action.payload);
                toast.success("نظر شما با موفقیت حذف شد")
            })
            .addCase(deleteSingleCourseComment.rejected, (state, action) => {
                toast.error("حذف نظر با مشکل مواجه شده است")
            })
    }

})

export default commentsSlice.reducer;