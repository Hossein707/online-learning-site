import { createSlice } from "@reduxjs/toolkit"
import { createAsyncThunk } from "@reduxjs/toolkit"
import { createCourse, deleteCourse, editCourse, getAllCourse, getCourse } from "../services/courseServices";
import { toast } from "react-toastify";


export const fetchCourses = createAsyncThunk("courses/fetchCourses", async () => {
    const response = await getAllCourse();
    return response.data;
})

export const getSingleCourse = createAsyncThunk("courses/getSingleCourse", async (initialcourseId) => {
    const response = await getCourse(initialcourseId);
    return response.data.course;

})

export const createSingleCourse = createAsyncThunk("courses/createSingleCourse", async (course) => {
    const response = await createCourse(course);
    return response.data.course;
})

export const editSingleCourse = createAsyncThunk("courses/editSingleCourse", async (course) => {
    const response = await editCourse(course, course.get("_id"));
    return response.data.course;
})

export const deleteSingleCourse = createAsyncThunk("courses/deleteSingleCourse", async (courseId) => {
    await deleteCourse(courseId);
    return courseId;
})


const initialState = {
    courses: [],
    totalCourse: 0
}

const coursesSlice = createSlice({
    name: "courses",
    initialState,
    reducers: {},
    extraReducers: builder => {
        builder
            .addCase(fetchCourses.fulfilled, (state, action) => {

                state.courses = action.payload.courses;
                state.totalCourse = action.payload.totalCourse;

            })
            .addCase(getSingleCourse.fulfilled, (state, action) => {
                const courseIndex = state.courses.findIndex(course => course._id === action.payload._id);
                state.courses[courseIndex] = action.payload;
                console.log(state.courses[courseIndex])
            })
            .addCase(createSingleCourse.fulfilled, (state, action) => {
                state.courses.push(action.payload);
                toast.success("دوره با موفقیت ثبت شد");
            })
            .addCase(createSingleCourse.rejected, (state, action) => {
                toast.error("ثبت دوره با خطا مواجه شد")
            })
            .addCase(editSingleCourse.fulfilled, (state, action) => {
                const courseIndex = state.courses.findIndex(course => course._id === action.payload._id);
                state.courses[courseIndex] = action.payload;
                toast.success("دوره با موفقیت ویرایش شد");
            })
            .addCase(editSingleCourse.rejected, (state, action) => {
                toast.error("ویرایش دوره با خطا مواجه شد")
            })
            .addCase(deleteSingleCourse.fulfilled, (state, action) => {
                state.courses = state.courses.filter(course => course._id !== action.payload);
                toast.success("دوره با موفقیت حذف شد");
            })
            .addCase(deleteSingleCourse.rejected, (state, action) => {
                toast.error("حذف دوره با خطا مواجه شد")
            })
    }

})

export default coursesSlice.reducer;