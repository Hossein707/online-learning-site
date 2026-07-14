import { createSlice } from "@reduxjs/toolkit"
import { createAsyncThunk } from "@reduxjs/toolkit"
import { createCategorie, deleteCategorie, editCategorie, getAllCategories, getCategorie } from "../services/categorieServices";
import { toast } from "react-toastify";





export const fetchCategories = createAsyncThunk("categories/fetchCategories", async () => {
    const response = await getAllCategories();
    return response.data;
})

export const getSingleCourse = createAsyncThunk("categories/getSingleCategorie", async (initialcategorieId) => {
    const response = await getCategorie(initialcategorieId);
    return response.data.categorie;

})

export const createSingleCategorie = createAsyncThunk("categories/createSingleCategorie", async (categorie) => {
    const response = await createCategorie(categorie);
    return response.data.categorie;

})


export const editSingleCategorie = createAsyncThunk("categories/editSingleCategorie", async (categorie) => {
    const response = await editCategorie(categorie, categorie._id);
    return response.data.categorie;
})

export const deleteSingleCategorie = createAsyncThunk("categories/deleteSingleCategorie", async (categorieId) => {
    await deleteCategorie(categorieId);
    return categorieId;
})

const initialState = {
    categories: [],
    totalCategorie: 0

}

const categoriesSlice = createSlice({
    name: "categories",
    initialState,
    reducers: {},
    extraReducers: builder => {
        builder
            .addCase(fetchCategories.fulfilled, (state, action) => {
                state.categories = action.payload.categories;
                state.totalCategorie = action.payload.totalCategorie;
            })
            .addCase(createSingleCategorie.fulfilled, (state, action) => {
                state.categories.push(action.payload);
                toast.success("دسته بندی جدید با موفقیت اضافه شد")
            })
            .addCase(createSingleCategorie.rejected, (state, action) => {
                toast.error("ثبت دسته بندی جدید با مشکل مواجه شده است")
            })
            .addCase(editSingleCategorie.fulfilled, (state, action) => {
                const categorieIndex = state.categories.findIndex(categorie => categorie._id === action.payload._id);
                state.categories[categorieIndex] = action.payload;
                toast.success("دسته بندی جدید با موفقیت ویرایش شد")
            })
            .addCase(editSingleCategorie.rejected, (state, action) => {
                toast.error("ویرایش دسته بندی با مشکل مواجه شده است")
            })
            .addCase(deleteSingleCategorie.fulfilled, (state, action) => {
                state.categories = state.categories.filter(categorie => categorie._id !== action.payload);
                toast.success("دسته بندی جدید با موفقیت حذف شد")
            })
            .addCase(deleteSingleCategorie.rejected, (state, action) => {
                toast.error("حذف دسته بندی با مشکل مواجه شده است")
            })
    }

})

export default categoriesSlice.reducer;