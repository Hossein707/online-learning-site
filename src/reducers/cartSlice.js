import { createSlice } from "@reduxjs/toolkit";
import { toast } from "react-toastify";


const initialState = {
    cartItems: localStorage.getItem("cartItems")
        ? JSON.parse(localStorage.getItem("cartItems"))
        : [],
    totalItems: localStorage.getItem("cartItems")
        ? JSON.parse(localStorage.getItem("cartItems")).length
        : 0,
    totalAmount: 0
}


const cartSlice = createSlice({
    name: "cart",
    initialState,
    reducers: {
        addToCart(state, action) {

            const existingIndex = state.cartItems.findIndex(
                item => item._id === action.payload._id
            )
            if (existingIndex >= 0) {
                toast.info("این دوره در سبد خرید شما موجود می باشد")
            }

            if (existingIndex < 0) {
                state.cartItems.push(action.payload)
                state.totalItems += 1;
                state.totalAmount += action.payload.price;
                toast.success("دوره به سبد خرید اضافه شد")

            }

            localStorage.setItem("cartItems", JSON.stringify(state.cartItems))
        }
        ,
        getTotalAmount(state, action) {
            let totalPrice = 0
            state.cartItems.forEach(cartItem => {
                totalPrice += cartItem.price
            })

            state.totalAmount = totalPrice
        }
        ,
        removeFromCart(state, action) {
            const index = state.cartItems.findIndex(cart => cart._id === action.payload)

            state.totalAmount -= state.cartItems[index].price;
            state.cartItems = state.cartItems.filter(cartItem => cartItem._id !== action.payload)
            state.totalItems = state.cartItems.length;

            localStorage.setItem("cartItems", JSON.stringify(state.cartItems))
            toast.info("دوره با موفقیت از سبد خرید شما حذف شد")


        }
    },

})

export const { addToCart, getTotalAmount, removeFromCart } = cartSlice.actions

export default cartSlice.reducer;