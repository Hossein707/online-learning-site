import { Link, useLocation } from "react-router";
import logoImg from "../../image/encyclopedia-learn-svgrepo-com.svg"
import DarkmodeButton from "./DarkmodeButton";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";

import { clearUser, provideUser } from "../../reducers/UserSlice";
import { toast } from "react-toastify";

const Navbar = () => {

    const cart = useSelector(state => state.cart)
    const user = useSelector(state => state.users.user)

    const dispatch = useDispatch()
    const location = useLocation()

    useEffect(() => {
        const token = localStorage.getItem("token") ? JSON.parse(localStorage.getItem("token")) : null

        if (token !== null) {
            // const decodeToken = jwt.decode(token, { complete: true })
            // console.log(decodeToken)
            // const dateNow = Date.now() / 1000;

            // if (decodeToken.payload.exp < dateNow) {
            //     localStorage.removeItem("token")
            // } else {
            //     // dispatch(provideUser(decodeToken.payload.user))
            // }
            dispatch(provideUser(token))
        }
    }, [])

    const handleLogout = () => {
        localStorage.removeItem("token")
        dispatch(clearUser())
        toast.success("خروج با موفقیت انجام شد")
    }

    return (

        <div className="sticky top-0 bg-white z-20 h-10 lg:h-12 flex justify-between items-center px-2 border-b-2 sm:px-6 lg:px-8 dark:bg-dark-bg dark:border-b-[1px] dark:border-dark-text">
            <div className="flex items-center justify-evenly gap-1 lg:gap-2">
                <Link to={"/"} className="w-5 lg:w-6">
                    <img src={logoImg} alt="" />
                </Link>

                <DarkmodeButton />

            </div>

            <div className="flex items-center justify-evenly gap-2">
                {Object.keys(user).length === 0
                    ? <div className="flex items-center justify-center text-sm bg-primary p-1 rounded-lg">
                        <Link to={"/register"} className="hover:cursor-pointer hover:text-white dark:text-dark-text dark:hover:text-dark">عضویت</Link>
                        <span>/</span>
                        <Link to={"/login"} state={{ from: location }} className="hover:cursor-pointer hover:text-white dark:text-dark-text dark:hover:text-dark">ورود</Link>
                    </div>
                    : <div className="text-xs">
                        <Link to={`/user/${user._id}`} className="hover:cursor-pointer hover:text-primary dark:text-dark-text dark:hover:text-primary">خوش آمدی {user.fullname}</Link>
                        <span className="dark:text-dark-text">/</span>
                        <i onClick={() => handleLogout()} className="hover:cursor-pointer hover:text-primary dark:text-dark-text dark:hover:text-primary">خروج</i>
                    </div>

                }

                <span className="text-light-white">|</span>
                <Link to={"/cart"} className="relative hover:cursor-pointer hover:text-primary fa-solid fa-cart-shopping dark:text-dark-text dark:hover:text-primary">
                    {cart?.totalItems > 0
                        ? <span className="absolute text-[9px] bg-primary text-white rounded-full p-1 -top-2 -right-2">{cart.totalItems}</span>
                        : null}
                </Link>


            </div>

        </div>

    );
}

export default Navbar;