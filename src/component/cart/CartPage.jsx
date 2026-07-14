import { useDispatch, useSelector } from "react-redux";

import defaultImg from '../../image/default-course-img.jpg'
import shoppingcartImg from '../../image/shoppingcart4.png'

import { useEffect } from "react";
import { getTotalAmount, removeFromCart } from "../../reducers/cartSlice";
import { DeleteAlert } from "../utils/DeleteAlert";
import CustomNumeralNumericFormat from "../utils/Price";
import { Link, useLocation } from "react-router";
import { apiPurchaseUser } from "../../reducers/UserSlice";

const CartPage = () => {

    const user = useSelector(state => state.users.user)

    const carts = useSelector(state => state.cart)

    const dispatch = useDispatch()
    const location = useLocation()

    useEffect(() => {
        dispatch(getTotalAmount())
    }, [dispatch])

    const handleDeleteCart = (cartId) => {
        dispatch(removeFromCart(cartId))
    }

    const handlePurchase = (cartItems) => {
        try {

            dispatch(apiPurchaseUser({ _id: user?._id, cartItems }))

        } catch (error) {
            console.log(error)
        }

    }

    return (
        <>

            <title>سبد خرید</title>
            <div className="py-4 px-2 sm:px-4">

                <p className="text-center text-lg text-primary mb-2 font-bold">سبد خرید</p>
                <div className="flex flex-col gap-2 sm:gap-4 items-center border-2 border-gray-500 rounded-lg py-2 sm:py-4 w-full dark:bg-dark-bg2">
                    {carts.cartItems.length > 0
                        ? carts.cartItems.map((cart, index) => (
                            <div key={index} className="flex items-center justify-center gap-2 sm:gap-4 w-[95%] sm:w-11/12 border-b-2 last-of-type:border-b-4 last-of-type:border-b-black dark:last-of-type:border-b-dark-text pb-2 sm:pb-4">
                                {cart.image
                                    ? <img className="w-[84px] h-[58px] sm:w-28 sm:h-20 object-fill basis-1/12 rounded-lg" src={`http://localhost:4000/images/course/${cart.image}`} alt="" />
                                    : <img className="w-[84px] h-[58px] sm:w-28 sm:h-20 object-fill basis-1/12 rounded-lg" src={defaultImg} alt="" />
                                }

                                <h2 title={cart.title} className="basis-6/12 font-bold text-xs sm:text-base line-clamp-1 dark:text-dark-text">{cart.title}</h2>
                                <p className="basis-2/12 text-xs sm:text-base dark:text-dark-text"> {cart.price === 0 || cart.price === null
                                    ? "رایگان"
                                    :
                                    <CustomNumeralNumericFormat
                                        value={cart.price}
                                        thousandSeparator=","
                                        suffix={' تومان'}
                                    />
                                }</p>
                                <i onClick={() => { DeleteAlert(handleDeleteCart, cart._id, cart.title) }} className="fa-solid fa-trash text-xs sm:text-base text-red-600 hover:cursor-pointer hover:text-red-800"></i>


                            </div>


                        ))


                        : <><img src={shoppingcartImg} alt="" />
                            <p className="sm:text-lg dark:text-dark-text">سبد خرید شما خالی است</p>
                        </>
                    }
                    {carts.cartItems.length > 0
                        ? <>
                            <p className="font-bold text-sm sm:text-base dark:text-dark-bg4">مبلغ کل : {' '}
                                <CustomNumeralNumericFormat
                                    value={carts.totalAmount}
                                    thousandSeparator=","
                                    suffix={' تومان'}
                                /></p>
                            {Object.keys(user).length === 0
                                ? <Link to={"/login"} state={{ from: location }} className="bg-primary py-1 px-2 text-sm sm:text-base rounded-md text-white transition-all hover:px-8">جهت پرداخت ابتدا وارد شوید</Link>
                                : <button onClick={() => handlePurchase(carts.cartItems)} className="bg-primary py-1 px-2 text-sm sm:text-base rounded-md text-white transition-all hover:px-8">پرداخت و تسویه حساب</button>
                            }

                        </>
                        : null}
                </div>

            </div >
        </>
    );
}

export default CartPage;