import logoImg from "../../../image/encyclopedia-learn-svgrepo-com.svg"
import DarkmodeButton from './../../common/DarkmodeButton';
import { Link } from "react-router";

const AdminNavbar = () => {


    const hamburgerMenu = () => {
        let sidebar = document.querySelector('#admin-sidebar');
        let menuBtn = document.querySelector('#hamburger-btn');
        sidebar.classList.toggle('active-clip-path')
        menuBtn.classList.toggle('fa-times')
        menuBtn.classList.toggle('fa-bars')
    }



    return (

        <div className="h-10 lg:h-12 border-b-2 flex justify-between items-center px-4 dark:bg-dark-bg">
            <div className="flex items-center justify-evenly gap-1 lg:gap-2">
                <Link to={"/admin"} className="w-5 lg:w-6">
                    <img src={logoImg} alt="" />
                </Link>
                <DarkmodeButton />

            </div>

            <div className="flex items-center justify-evenly gap-2">
                <i className="hover:cursor-pointer hover:text-primary fa-solid fa-user dark:text-light-bg"></i>
                <span className="text-light-white">|</span>
                <label onClick={hamburgerMenu} id="hamburger-btn" className="hover:text-primary hover:cursor-pointer z-20 fa fa-bars dark:text-light-bg"></label>


            </div>

        </div>

    );
}

export default AdminNavbar;