import defaultImg from '../../image/default-course-img.jpg'
// import Swiper from "swiper";

import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchMasters } from "../../reducers/MasterSlice";
import ShowTime from "../common/ShowTime";
import { Link } from "react-router";
import { addToCart } from '../../reducers/cartSlice';
import CustomNumeralNumericFormat from '../utils/Price';
// import { CustomNumeralNumericFormat } from "../utils/Price";



const Course = ({ course }) => {



    const dispatch = useDispatch();

    const masters = useSelector(state => state.masters.masters);
    const masterOfCourse = masters.find(master => master._id === course.masterId)

    const handleAddToCart = (item) => {
        dispatch(addToCart(item))
    }

    useEffect(() => {
        dispatch(fetchMasters());
    }, [dispatch]);

    return (
        <div key={course._id} className="mx-auto sm:mx-0 scale-95 w-36 sm:w-[19rem] hover:border-primary hover:shadow-md  hover:shadow-primary group border-2 pb-0 rounded-md border-light-white dark:bg-dark-bg2 dark:border-dark-border dark:hover:border-primary">

            <Link to={`/courses/${course._id}`}>
                {course.image
                    ? <img className="relative rounded-xl p-1 sm:p-3 group-hover:rounded-t-md group-hover:rounded-b-none group-hover:p-0 transition-all w-full h-28 sm:h-52 m-auto object-fill" src={`http://localhost:4000/images/course/${course.image}`} alt="" />
                    : <img className="relative rounded-xl p-1 sm:p-3 group-hover:rounded-t-md group-hover:rounded-b-none group-hover:p-0 transition-all w-full h-28 sm:h-52 m-auto object-fill" src={defaultImg} alt="" />}
                <ShowTime timestamp={course.createdAt} />

            </Link>
            <div className='p-1 sm:p-3'>
                <Link to={`/courses/${course._id}`}>
                    <h3 title={course.title} className="text-xs sm:text-base line-clamp-1 font-semibold sm:mb-3 dark:text-dark-text">{course.title}</h3>
                </Link>

                <div className="inline-flex hover:text-primary items-center gap-1 text-light-black text-[10px] sm:text-sm mb-1 dark:text-dark-text2 dark:hover:text-primary">
                    <i className="fa-solid fa-chalkboard-user"></i>
                    <Link to={`/masters/${course.masterId}`}>{masterOfCourse?.fullname}</Link>

                </div>

                <div className="flex items-center gap-1 text-light-black text-[10px] sm:text-sm mb-1 sm:mb-3 dark:text-dark-text2">
                    <i className="fa-solid fa-video"></i>
                    <CustomNumeralNumericFormat
                    value={course.videoes?.length}
                    suffix={' ویدئو'}
                    />
                </div>
                <div className='flex items-center justify-between pt-3 sm:pt-4 border-t-2 mb-2'>
                    <p className="text-xs sm:text-sm">

                        {course.price === 0 || course.price === null
                            ?
                            <span className="border leading-5 p-1 px-2 bg-primary rounded-md dark:border-0">
                                رایگان
                            </span>

                            :
                            <CustomNumeralNumericFormat className="border p-1 px-2 bg-primary rounded-md dark:border-0"
                                value={course.price}
                                thousandSeparator=","
                                suffix={' تومان'}
                            />
                        }



                    </p>
                    {course.price === 0 || course.price === null
                        ? null
                        : <i onClick={() => handleAddToCart(course)} className='fa-solid fa-cart-shopping text-sm dark:text-dark-text dark:hover:text-primary transition-all hover:text-primary hover:scale-125 hover:cursor-pointer'></i>
                    }

                </div>
            </div>

        </div >
    );
}

export default Course;