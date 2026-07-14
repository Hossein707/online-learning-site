import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { toast } from "react-toastify";
import { createCourseVideo, deleteCourseVideo, getAllCourseVideo } from "../services/videoServices";




export const fetchCourseVideos = createAsyncThunk("videos/fetchCourseVideos", async (courseId) => {
    const response = await getAllCourseVideo(courseId);
    return response.data.videos;
    
})

export const createSingleCourseVideo = createAsyncThunk("videos/createSingleCourseVideo", async (video) => {
    const response = await createCourseVideo(video);
    return response.data.video;

})

export const deleteSingleCourseVideo = createAsyncThunk("videos/deleteSingleCourseVideo", async (item) => {
    await deleteCourseVideo(JSON.parse(item).courseId, JSON.parse(item).videoId);
    return JSON.parse(item).videoId;
})



const initialState = {
    videos: [],
    isLoading:false

}


const videosSlice = createSlice({
    name: "videos",
    initialState,
    reducers: {},
    extraReducers: builder => {
        builder
            .addCase(fetchCourseVideos.fulfilled, (state, action) => {
                state.videos = action.payload;
            })
            .addCase(createSingleCourseVideo.fulfilled, (state, action) => {
                state.videos.push(action.payload);
                state.isLoading=false;
                toast.success("ویدئو با موفقیت ثبت شد")
            })
            .addCase(createSingleCourseVideo.rejected, (state, action) => {
                state.isLoading=false;
                toast.error("ثبت ویدئو با مشکل مواجه شده است")
            })
            .addCase(createSingleCourseVideo.pending, (state, action) => {
                state.isLoading=true;
               
            })
            // .addCase(editSingleCourseComment.fulfilled, (state, action) => {
            //     const commentIndex = state.comments.findIndex(comment => comment._id === action.payload._id);
            //     state.comments[commentIndex] = action.payload;
            //     toast.success("نظر شما با موفقیت ویرایش شد")
            // })
            // .addCase(editSingleCourseComment.rejected, (state, action) => {
            //     toast.error("ویرایش نظر شما با مشکل مواجه شده است")
            // })
            .addCase(deleteSingleCourseVideo.fulfilled, (state, action) => {
                state.videos = state.videos.filter(video => video._id !== action.payload);
                toast.success("ویدئو با موفقیت حذف شد")
            })
            .addCase(deleteSingleCourseVideo.rejected, (state, action) => {
                toast.error("حذف ویدئو با مشکل مواجه شده است")
            })
    }

})

export default videosSlice.reducer;