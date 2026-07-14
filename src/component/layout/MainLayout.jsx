

// import { ToastContainer } from 'react-toastify';
import Header from '../common/Header';
import Footer from '../common/Footer';
import Navbar from '../common/Navbar';
import Categorie from '../categorie/Categorie';
import Home from '../Home';
import AboutUs from '../common/AboutUs';

const MainLayout = () => {

    return (
        <>
            {/* <ToastContainer rtl={true} position="top-right" theme="colored" /> */}
            <Navbar/>
            <Header />
            <Home />
            <AboutUs/>
            <Footer />
        </>
    );
}

export default MainLayout;