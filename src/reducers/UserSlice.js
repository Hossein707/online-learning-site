import { createSlice } from "@reduxjs/toolkit"
import { createAsyncThunk } from "@reduxjs/toolkit"
import { toast } from "react-toastify";
import { getUser, loginUser, purchase, registerUser } from "../services/userServices";






export const fetchUsers = createAsyncThunk("users/fetchUsers", async () => {
    const response = await getAllUser();
    return response.data;
})

export const getSingleUser = createAsyncThunk("users/getSingleUser", async (initialuserId) => {
    const response = await getUser(initialuserId);
    return response.data;

})

// export const createSingleUser=createAsyncThunk("users/createSingleUser",async (user)=>{
//     const response=await createUser(user);
//     return response.data;
// })
export const apiRegisterUser = createAsyncThunk("users/apiRegisterUser", async (user) => {
    const response = await registerUser(user);
    return response.data;

})
export const apiLoginUser = createAsyncThunk("users/apiLoginUser", async (user) => {
    const response = await loginUser(user);
    return response.data;

})

export const apiPurchaseUser = createAsyncThunk("users/apiPurchaseUser", async (cartArray) => {
    // console.log(cartArray.get("cartItems"))
    const response = await purchase(cartArray);
    console.log(response)
    return response.data;

})

export const editSingleUser = createAsyncThunk("users/editSingleUser", async (user) => {
    const response = await editUser(user, user.id);
    return response.data;
})

export const deleteSingleUser = createAsyncThunk("users/deleteSingleUser", async (userId) => {
    await deleteUser(userId);
    return userId;
})

const initialState = {
    user: {},
    singleUser: {}
}



const usersSlice = createSlice({
    name: "users",
    initialState,
    reducers: {
        provideUser(state, action) {
            state.user = action.payload;
        },
        clearUser(state, action) {
            state.user = {}
        }
    },
    extraReducers: builder => {
        builder
            // .addCase(fetchUsers.fulfilled, (state, action) => {
            //     state.users = action.payload;
            // })
            // .addCase(getSingleUser.fulfilled, (state, action) => {
            //     const userIndex = state.users.findIndex(user => user.id === action.payload.id);
            //     state.users[userIndex] = action.payload;
            // })
            .addCase(apiRegisterUser.fulfilled, (state, action) => {

                // state.users.push(action.payload);
                // console.log("کاربر ثبت شد")
                toast.success("ثبت نام با موفقیت انجام شد");
            })
            .addCase(apiRegisterUser.rejected, (state, action) => {

                toast.error("مشکلی در ثبت نام پیش آمده");
                // console.log(action.error)
                // console.log("مشکلی پیش آمده")
            })
            .addCase(apiLoginUser.fulfilled, (state, action) => {

                localStorage.setItem("token", JSON.stringify(action.payload.user))
                state.user = action.payload.user
                toast.success("ورود موفقیت آمیز بود")

            })
            .addCase(apiLoginUser.rejected, (state, action) => {
                toast.error("ایمیل یا رمز اشتباه است")

            })
            .addCase(apiPurchaseUser.fulfilled, (state, action) => {
                toast.success("پرداخت موفق")
                console.log(action.payload)
            })
            .addCase(getSingleUser.fulfilled, (state, action) => {

                state.singleUser = action.payload
            })
        // .addCase(editSingleUser.fulfilled, (state, action) => {
        //     const userIndex = state.users.findIndex(user => user.id === action.payload.id);
        //     state.users[userIndex] = action.payload;
        // })
        // .addCase(deleteSingleUser.fulfilled, (state, action) => {
        //     state.users = state.users.filter(user => user.id !== action.payload);
        // })
    }

})

export const { provideUser, clearUser } = usersSlice.actions;

export default usersSlice.reducer;