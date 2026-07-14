import { Outlet } from "react-router";
import AdminNavbar from "../common/AdminNavbar";
import AdminSidebar from "../common/AdminSidebar";
import { ToastContainer } from "react-toastify";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { provideUser } from "../../../reducers/UserSlice";
import { redirect } from "react-router"
import AccessDenied from "../../common/AccessDenied";

const AdminLayout = () => {

    const user = useSelector(state => state.users.user)

    const dispatch = useDispatch()

    useEffect(() => {
        const token = localStorage.getItem("token") ? JSON.parse(localStorage.getItem("token")) : null

        if (token !== null) {
            dispatch(provideUser(token))
        }
    }, [])

    const closehamburgerMenu = () => {
        let sidebar = document.querySelector('#admin-sidebar');
        let menuBtn = document.querySelector('#hamburger-btn');
        sidebar.classList.remove('active-clip-path')
        menuBtn.classList.remove('fa-times')
        menuBtn.classList.add('fa-bars')
    }



    return (
        <>

            {
                user?.isAdmin
                    ? (<>
                        < AdminNavbar />
                        <ToastContainer rtl={true} position="top-right" theme="colored" />
                        <div className="block md:grid md:grid-cols-7">
                            <AdminSidebar closemenu={closehamburgerMenu} />
                            <section className="w-full md:col-span-5">
                                <h1 className="text-center my-6 mx-0 text-dark dark:text-white">پنل مدیریت سایت</h1>
                                <Outlet></Outlet>
                            </section>
                        </div>
                    </>)
                    : <AccessDenied />
            }
        </>


    );
}

export default AdminLayout;