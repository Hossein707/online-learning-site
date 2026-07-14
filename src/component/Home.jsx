// import Courses from "./Course/Courses";
// import Sidebar from "./sidebar";
// import Article from './Article/Article';
// import { fetchArticles } from "../reducers/ArticleSlice";
// import { Helmet, HelmetProvider } from "react-helmet-async";

import telegramImg from "../image/telegram-svgrepo-com.svg"
import { SwiperSlide, Swiper } from "swiper/react";
import 'swiper/css';
import { Link } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { fetchCourses } from "../reducers/CourseSlice";
import { fetchCategories } from "../reducers/CategorieSlice";
import { sortedByFreePrice, sortedByLike, sortedByLowerPrice, sortedByNewest } from "./utils/sort";
import { paginate } from "./utils/paginate";
import Courses from "./course/Courses";
import { fetchMasters } from "../reducers/MasterSlice";
import SwiperCourse from "./course/SwiperCourse";
import Categories from "./categorie/Categories";
import Masters from "./master/Masters";


const Home = () => {

    const dispatch = useDispatch();

    const courses = useSelector(state => state.courses.courses);
    const masters = useSelector(state => state.masters.masters);
    // const masterOfCourse = masters.find(master => master._id === course.masterId)
    // const articles = useSelector(state => state.articles.articles);
    const categories = useSelector(state => state.categories.categories);

    const totalCourse = useSelector(state => state.courses.totalCourse)
    const totalMaster = useSelector(state => state.masters.totalMaster)
    const totalCategorie = useSelector(state => state.categories.totalCategorie)


    useEffect(() => {

        dispatch(fetchCourses());
        dispatch(fetchMasters());
        // dispatch(fetchArticles());
        dispatch(fetchCategories())
    }, [dispatch]);

    const newcourse = sortedByNewest(courses);
    const freecourse = sortedByFreePrice(newcourse)
    const mostlikecourse = sortedByLike(courses);

    const newCategorie=sortedByNewest(categories)
    // const newarticle = sortedByNewest(articles);
    // const mostlikearticle = sortedByLike(articles);

    const newestCourses = paginate(newcourse, 1, 7);
    const lowestCourses = paginate(freecourse, 1, 7)
    const likeCourses = paginate(mostlikecourse, 1, 7);

    const paginateCategories = paginate(newCategorie, 1, 16)
    const paginatedMasters = paginate(masters, 1, 8)
    // const newestArticles = paginate(newarticle, 1, 3);
    // const likeArticles = paginate(mostlikearticle, 1, 4);

    return (


        // <HelmetProvider>
        //     <div id="parent">
        //         <Helmet>
        //             <title>صفحه ی اصلی</title>
        //         </Helmet>

        //         <div id="main-content">
        //             {categories ? <Sidebar categories={categories} /> : null}
        //             <div id="content">

        //                 <div className="last-courses">
        //                     <div className="last-courses-title">
        //                         <h2>آخرین دوره ها</h2>
        //                         <Link to="/coursearchive">مشاهده ی تمامی دوره ها</Link>
        //                     </div>
        //                     <Courses courses={newcourse} />
        //                 </div>

        //                 <div className="last-courses">
        //                     <div className="last-courses-title">
        //                         <h2>محبوب ترین دوره ها</h2>
        //                         <Link to="/coursearchive">مشاهده ی تمامی دوره ها</Link>
        //                     </div>
        //                     <Courses courses={likeCourses} />
        //                 </div>

        //             </div>
        //         </div>
        //     </div>
        // </HelmetProvider>



        <div className="px-2 sm:px-6 lg:px-8">

            <div className="mb-6 lg:mb-12">
                <div className="flex justify-between text-base lg:text-lg font-extrabold border-b-2 border-light-black pb-3 mb-5">
                    <p className="dark:text-dark-text">دسته بندی های آموزشی<i className="mr-[6px]">({totalCategorie})</i></p>
                    <Link to={"/categoriePage"} className="text-primary hover:scale-110 transition-all">دیدن همه</Link>
                </div>
                <Categories categories={paginateCategories} />
            </div>

            <div className="mb-6 lg:mb-12">
                <div className="flex justify-between text-base lg:text-lg font-extrabold border-b-2 border-light-black pb-3 mb-3 lg:mb-5">
                    <p className="dark:text-dark-text">آموزش های جدید<i className="mr-[6px]">({totalCourse})</i></p>
                    <Link to={"/coursearchive"} className="text-primary hover:scale-110 transition-all">دیدن همه</Link>
                </div>
                <SwiperCourse courses={newestCourses} />
            </div>

            <div className="mb-6 lg:mb-12">
                <div className="flex justify-between text-base lg:text-lg font-extrabold border-b-2 border-light-black pb-3 mb-3 lg:mb-5">
                    <p className="dark:text-dark-text">آموزش های جدید رایگان<i className="mr-[6px]">({totalCourse})</i></p>
                    <Link to={"/coursearchive"} className="text-primary hover:scale-110 transition-all">دیدن همه</Link>
                </div>
                <SwiperCourse courses={lowestCourses} />
            </div>

            <div className="mb-6 lg:mb-12">
                <div className="flex justify-between text-base lg:text-lg font-extrabold border-b-2 border-light-black pb-3 mb-5">
                    <p className="dark:text-dark-text">اساتید<i className="mr-[6px]">({totalMaster})</i></p>
                    <Link to={"/masters"} className="text-primary hover:scale-110 transition-all">دیدن همه</Link>
                </div>
                <Masters masters={paginatedMasters} />
            </div>

            {/* <div className="mx-8 mb-12">
                <div className="flex justify-between text-lg font-extrabold border-b-2 border-light-black pb-3 mb-5">
                    <p>آموزش های پر مخاطب رایگان</p>
                    <Link className="text-primary hover:scale-110 transition-all">دیدن همه</Link>
                </div>


            </div> */}

        </div>


    );
}

export default Home;

