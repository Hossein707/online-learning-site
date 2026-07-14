import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, Navigate, useLocation, useNavigate, useParams } from "react-router";
import { fetchCourses } from './../../reducers/CourseSlice';
import { fetchMasters } from './../../reducers/MasterSlice';
import SingleCourseSidebar from "./SingleCourseSidebar";
import defaultImg from '../../image/default-course-img.jpg'
import SwiperCourse from "./SwiperCourse";
import { paginate } from "../utils/paginate";
import { createSingleCourseComment, fetchCourseComments } from "../../reducers/CommentSlice";
import { ErrorMessage, Field, Form, Formik } from "formik";
import { commentSchema } from "../../validation/commentValidation";
// import { ToastContainer } from "react-toastify";
import Comment from "../comment/Comment";
import { nanoid } from "@reduxjs/toolkit";
import { addToCart } from "../../reducers/cartSlice";
import CustomNumeralNumericFormat from "../utils/Price";

const SingleCoursePage = () => {



    const { courseId } = useParams();

    const course = useSelector(state => state.courses.courses.find(course => course._id === courseId));
    const autherCourses = useSelector(state => state.courses.courses.filter(mycourse => mycourse.masterId === course.masterId))
    const comments = useSelector(state => state.comments.comments);

    const masters = useSelector(state => state.masters.masters);
    const masterOfCourse = masters.find(master => master._id === course.masterId)

    const existedCart = useSelector(state => state.cart.cartItems.find(cartItem => cartItem?._id === course?._id))

    const user = useSelector(state => state.users.user)

    const dispatch = useDispatch();
    const navigate = useNavigate();
    const location = useLocation();

    const [videoPath, setVideoPath] = useState("")


    const TextareaComponent = (props) => (
        <textarea name="comment" placeholder="نظر خود را بنویسید" {...props}>
        </textarea>
    )

    useEffect(() => {
        dispatch(fetchCourses())
        dispatch(fetchCourseComments(courseId))
        dispatch(fetchMasters());
    }, [dispatch])

    useEffect(() => {
        document.body.style = "margin-bottom:30px"

        return () => {
            document.body.style = "margin-bottom:0px"
        }
    }, [])


    const paginatedAutherCourses = paginate(autherCourses, 1, 6);




    const handleAddToCart = (item) => {
        dispatch(addToCart(item))
    }


    return (

        <>

            <div className="fixed z-20 flex items-center justify-between w-full bottom-0 bg-gray-200 border-t-2 border-t-primary p-2">
                {course?.price !== 0
                    ? <>
                        {existedCart
                            ? <Link to={"/cart"} className="px-2 py-2 bg-primary rounded-md text-xs text-white hover:bg-darkprimary"><i className="fa-solid fa-shopping-cart ml-2"></i>رفتن به سبد خرید</Link>
                            : <button onClick={() => handleAddToCart(course)} className="px-2 py-2 bg-primary rounded-md text-xs text-white hover:bg-darkprimary"><i className="fa-solid fa-shopping-cart ml-2"></i>افزودن به سبد خرید</button>
                        }

                        <p className="text-sm">
                            <CustomNumeralNumericFormat
                                value={course?.price}
                                thousandSeparator=","
                                suffix={' تومان'}
                            />
                        </p>
                    </>
                    : <>
                        <Link to={"/register"} className="px-2 py-2 bg-primary rounded-md text-xs text-white hover:bg-darkprimary">شروع یادگیری</Link>
                        <p className="text-sm">رایگان</p>
                    </>
                }

            </div>

            {/* <Helmet>
                    <title>{course?.title}</title>
                </Helmet> */}
            <div className="flex flex-wrap-reverse md:flex-nowrap gap-0 md:gap-2 justify-between px-2 lg:px-8 mt-2 lg:mt-7 mb-2 lg:mb-7">
                {course ? <SingleCourseSidebar masterOfCourse={masterOfCourse?.fullname} course={course} /> : null}

                <div className="w-full md:basis-3/4">
                    {course ?
                        <div className="bg-white border border-gray-700 min-h-80 mb-2 md:mb-4 dark:bg-dark-bg2">
                            <div>
                                {course.image
                                    ? <img className="md:w-full object-contain block my-0 mx-auto p-2 rounded-xl" src={`http://localhost:4000/images/course/${course.image}`} alt="" />
                                    : <img className="md:w-full object-contain block my-0 mx-auto p-2 rounded-xl" src={defaultImg} alt="" />
                                }

                                <div className="py-2 md:py-3 px-2 border-b-4 border-dashed border-primary">
                                    <span className="text-base md:text-xl text-primary">
                                        <i className="fa fa-tags">  پیش نیازهای این دوره :</i>
                                    </span>
                                    {course.preNeededList.length > 0 ? course.preNeededList?.map((preneed, index) => (
                                        <div className="mt-1 md:mt-2 text-sm md:text-base text-[#606060] dark:text-dark-text2" key={index}>{preneed}</div>
                                    )) : <div className="mt-1 md:mt-2 text-sm md:text-base text-[#606060] dark:text-dark-text2">این دوره پیش نیازی ندارد</div>}
                                </div>
                                <h2 className="my-2 px-2 font-bold text-sm md:text-xl dark:text-dark-text"> {course.title}</h2>
                                <p className="px-2 text-sm dark:text-dark-text">{course?.content}</p>

                            </div>
                        </div>
                        : null}



                    <div className="w-full my-0 mx-auto border border-gray-700 bg-white rounded mb-2 md:mb-4 pt-2 md:pt-4 dark:bg-dark-bg2">
                        <div className="w-11/12 my-0 mx-auto mb-3 md:mb-4">
                            <video className="aspect-video w-full mb-4" src={`http://localhost:4000/videoes/${videoPath}`} controls >
                            </video>
                            <ul>
                                {course?.videoes?.map((video, index) => (

                                    <li className="first:border-t-[1px] border-gray-600" key={video._id}>
                                        <div className="relative border border-gray-600 border-t-0 flex flex-col pt-1 lg:py-2 px-0 lg:gap-2">
                                            <span className="inline-flex items-center justify-center text-xs w-5 h-5 lg:w-8 lg:h-8 lg:text-base text-white text-center  bg-primary rounded-full absolute -top-2 -right-3">{index + 1}</span>
                                            <div className="flex justify-start items-center">
                                                <h2 className="mr-2 text-sm lg:mr-7 lg:text-base dark:text-dark-text">{video.title}</h2>
                                            </div>
                                            <div className="flex justify-between items-center py-0 px-2">
                                                <h5 className="inline-block text-xs lg:text-sm text-gray-600 dark:text-dark-text2">6:45</h5>
                                                <div className="flex gap-2 lg:text-lg">
                                                    <Link onClick={() => {
                                                        setVideoPath(video.name)
                                                    }} ><i className="fa fa-play-circle text-blue-800"></i></Link>
                                                    <a href={`http://localhost:4000/videoes/${video.name}`} target="_blank" download={video.title}><i className="fa fa-download text-green-600"></i></a>
                                                </div>
                                            </div>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>


                </div>
            </div>

            <div className="px-2 sm:px-6 lg:px-8">
                <div className="flex justify-between text-sm sm:text-base lg:text-lg font-extrabold border-b-2 border-light-black pb-2 mb-2 lg:mb-5">
                    <p className="dark:text-dark-text">دوره های استاد {masterOfCourse?.fullname}<i className="mr-[6px]">({autherCourses?.length})</i></p>
                    <Link to={`/masters/${masterOfCourse?._id}`} className="text-primary hover:scale-110 transition-all">دیدن همه</Link>
                </div>

                <SwiperCourse courses={paginatedAutherCourses} />
            </div>

            <div className="border border-gray-700 rounded-md bg-white mb-2 md:mb-4 mx-2 sm:mx-6 lg:mx-8 dark:bg-dark-bg2">
                <div className="bg-primary rounded-t-md text-center py-1 mb-2">
                    <h2 className="text-white">
                        ارسال نظر
                    </h2>
                </div>

                <div>
                    <Formik
                        initialValues={{ name: "", email: "", content: "" }}
                        onSubmit={(values) => {
                            const date = new Date();
                            dispatch(createSingleCourseComment({ _id: nanoid(), createdAt: date.toISOString(), courseId, name: values.name, email: values.email, content: values.content }));
                            values.name = "";
                            values.email = "";
                            values.content = "";
                        }}
                        validationSchema={commentSchema} >
                        <Form className="flex flex-col">
                            <div className="flex px-1 gap-1 items-center mb-2">
                                <label className="text-sm dark:text-dark-text">نام :</label>
                                <Field className="border border-gray-400 rounded text-sm p-1" type="text" name="name" />
                            </div>
                            <ErrorMessage name="name" render={(msg) => (
                                <div className="input-error-message mr-2">{msg}</div>
                            )} />

                            <div className="flex px-1 gap-1 items-center mb-2">
                                <label className="text-sm dark:text-dark-text">ایمیل :</label>
                                <Field className="border border-gray-400 rounded text-sm p-1" type="email" name="email" />
                            </div>
                            <ErrorMessage name="email" render={(msg) => (
                                <div className="input-error-message mr-2">{msg}</div>
                            )} />


                            <Field className="resize-none text-sm min-h-20 w-11/12 mx-auto p-1 mb-2 bg-[#e3e7ea]" type="text" name="content" as={TextareaComponent} />
                            <ErrorMessage name="content" render={(msg) => (
                                <div className="input-error-message mr-2">{msg}</div>
                            )} />

                            {Object.keys(user).length === 0
                                ? <Link to={"/login"} state={{ from: location }} className="p-1 my-2 bg-primary text-sm mx-auto rounded text-white hover:bg-[#006ea6]">برای ثبت نظر ابتدا وارد شوید</Link>

                                : <button className="p-1 my-2 mx-auto w-1/3 bg-primary text-sm outline-none rounded border-none text-white hover:bg-[#006ea6]" type="submit">
                                    ثبت نظر
                                </button>
                            }

                        </Form>
                    </Formik>

                    {/* <ToastContainer rtl={true} position="top-right" theme="colored" /> */}

                    {comments?.map((comment, index) =>
                    (
                        <Comment key={index} comment={comment} courseId={courseId} />
                    ))}

                </div>
            </div>



        </>
    );
}

export default SingleCoursePage;