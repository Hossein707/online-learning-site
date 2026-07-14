import { createSlice } from "@reduxjs/toolkit"
import { createAsyncThunk } from "@reduxjs/toolkit"
import { createMaster, deleteMaster, editMaster, getAllMasters, getMaster } from "../services/MasterServices";
import { toast } from "react-toastify";





export const fetchMasters = createAsyncThunk("masters/fetchMasters", async () => {
    const response = await getAllMasters();
    return response.data;
})

export const getSingleMaster = createAsyncThunk("masters/getSingleMaster", async (initialmasterId) => {
    const response = await getMaster(initialmasterId);
    return response.data.master;

})

export const createSingleMaster = createAsyncThunk("masters/createSingleMaster", async (master) => {
    const response = await createMaster(master);
    return response.data.master;
})


export const editSingleMaster = createAsyncThunk("masters/editSingleMaster", async (master) => {
    const response = await editMaster(master, master.get("_id"));
    return response.data.master;
})

export const deleteSingleMaster = createAsyncThunk("masters/deleteSingleMaster", async (masterId) => {
    await deleteMaster(masterId);
    return masterId;
})

const initialState = {
    masters: [],
    totalMaster: 0

}

const mastersSlice = createSlice({
    name: "masters",
    initialState,
    reducers: {},
    extraReducers: builder => {
        builder
            .addCase(fetchMasters.fulfilled, (state, action) => {
                state.masters = action.payload.masters;
                state.totalMaster = action.payload.totalMaster
            })
            .addCase(getSingleMaster.fulfilled, (state, action) => {
                const masterIndex = state.masters.findIndex(master => master._id === action.payload.id);
                state.masters[masterIndex] = action.payload;
            })
            .addCase(createSingleMaster.fulfilled, (state, action) => {
                state.masters.push(action.payload);
                toast.success("استاد جدید با موفقیت ثبت شد")
            })
            .addCase(createSingleMaster.rejected, (state, action) => {
                toast.error("ثبت استاد با مشکل مواجه شده است")
            })
            .addCase(editSingleMaster.fulfilled, (state, action) => {
                const masterIndex = state.masters.findIndex(master => master._id === action.payload.id);
                state.masters[masterIndex] = action.payload;
                toast.success("استاد با موفقیت ویرایش شد")
            })
            .addCase(editSingleMaster.rejected, (state, action) => {
                toast.error("ویرایش استاد با مشکل مواجه شده است")
            })
            .addCase(deleteSingleMaster.fulfilled, (state, action) => {
                state.masters = state.masters.filter(master => master._id !== action.payload);
                toast.success("استاد با موفقیت حذف شد")
            })
            .addCase(deleteSingleMaster.rejected, (state, action) => {
                toast.error("حذف استاد با مشکل مواجه شده است")
            })
    }

})

export default mastersSlice.reducer;
