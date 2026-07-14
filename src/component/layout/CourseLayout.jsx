// import { Outlet } from "react-router-dom";

// import { HelmetProvider } from "react-helmet-async";
import { Outlet } from "react-router";
import Footer from "../common/Footer";
import Navbar from "../common/Navbar";


const CourseLayout = () => {

    return (
        <>
            {/* <HelmetProvider> */}
                <Navbar />
                <Outlet />
                <Footer />
            {/* </HelmetProvider> */}

        </>
    );
}

export default CourseLayout;