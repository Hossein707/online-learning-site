import { Link } from "react-router";
import { getCreationFullDate } from "../utils/dateConvert";
import CustomNumeralNumericFormat from "../utils/Price";




const SingleCourseSidebar = ({ course, masterOfCourse }) => {

    return (
        <div className="basis-full md:basis-1/4">
            <div className="w-full mb-3">
                <div className="w-full mb-2 lg:mb-4 bg-white border border-green-600 rounded-md dark:bg-dark-bg2">

                    <div className="flex text-sm sm:text-base justify-center items-center rounded-t-md bg-green-600 py-2 lg:py-3 px-2 lg:text-lg text-white">
                       
                        <b className="text-sm">قیمت دوره :</b>
                        {course.price === 0 || course.price === "0"
                            ? <b className="mr-1">رایگان</b>
                            : <b className="mr-1">
                                <CustomNumeralNumericFormat
                                    value={course?.price}
                                    thousandSeparator=","
                                    suffix={' تومان'}
                                />
                            </b>
                        }

                    </div>

                    <ul className="p-2 text-xs sm:text-sm space-y-2 dark:text-dark-text">
                        <li>
                            <i className="fa fa-user ml-2"></i>
                            <span>مدرس :</span>
                            <span className="font-bold">{masterOfCourse}</span>
                        </li>
                        {/* <li>
                            <i className="fa fa-users"></i>
                            <span> تعداد دانشجویان دوره :</span>
                            <span className="course-details-content" id="student-count">{course.studentCount}</span>
                        </li>
                        <li>
                            <i className="fa fa-video-camera"></i>
                            <span>تعداد ویدئوها :</span>
                            <span className="course-details-content" id="video-count">{course.videoNumber}</span>
                        </li>
                        <li>
                            <i className="fa fa-clock-o"></i>
                            <span>مدت زمان دوره :</span>
                            <span className="course-details-content" id="time-of-course">{course.totalVideoTime}</span>
                        </li> */}
                        <li>
                            <i className="fa fa-area-chart ml-2"></i>
                            <span>سطح :</span>
                            <span className="font-bold" id="level-of-course">{course.courseLevel}</span>
                        </li>
                        {/* <li>
                            <i className="fa fa-exclamation-circle"></i>
                            <span>وضعیت دوره :</span>
                            <span className="course-details-content" id="status-of-course">{course.courseStatus}</span>
                        </li> */}
                        <li>
                            <i className="fa fa-calendar ml-2"></i>
                            <span>تاریخ ایجاد :</span>
                            <span className="font-bold" id="calender-of-course">{getCreationFullDate(course.createdAt)}</span>
                        </li>
                    </ul>

                    <a href=""><button className="block w-2/3 mx-auto mt-2 mb-2 lg:mt-4 lg:mb-4 py-2 bg-green-600 border border-green-600 rounded-md text-white text-sm transition-all hover:w-4/5 hover:bg-green-600 ">ثبت نام دوره</button></a>

                </div>

                <div className="w-full bg-white border border-primary rounded-md dark:bg-dark-bg2">
                    <div className="flex flex-col justify-center items-center py-2 px-0 gap-4">
                        <div className="share-title">
                            <span className="text-black text-base dark:text-dark-text">اشتراک گزاری</span>
                        </div>

                        <div className="share-items text-2xl">
                            {/* <!--Twitter--> */}
                            <a className="my-0 mx-4 md:mx-2 lg:mx-4" href="https://twitter.com/home?status=Reading: <?php the_permalink(); ?>" title="Share this post on Twitter!" target="_blank"><i className="fa-brands fa-twitter text-[#00acee] hover:scale-125 transition-all"></i></a>
                            {/* <!--Facebook--> */}
                            <a className="my-0 mx-4 md:mx-2 lg:mx-4" href="https://www.facebook.com/sharer.php?u=<?php the_permalink();?>&t=<?php the_title(); ?>" target="_blank"><i className="fa-brands fa-facebook text-[#3b5998] hover:scale-125 transition-all"></i></a>

                            {/* <!--Telegram--> */}
                            <a className="my-0 mx-4 md:mx-2 lg:mx-4" href="https://t.me/share/url?url=<?php the_permalink(); ?>&amp;title=<?php the_title(); ?>" title="share on Telegram" rel="nofollow" target="_blank"><i className="fa-brands fa-telegram text-[#0088cc] hover:scale-125 transition-all"></i></a>
                            {/* <!--whatsapp--> */}
                            <a className="my-0 mx-4 md:mx-2 lg:mx-4" href="whatsapp://send?text=<?php the_permalink(); ?>" data-action="share/whatsapp/share"><i className="fa-brands fa-whatsapp text-[#25D366] hover:scale-125 transition-all"></i></a>
                        </div>

                    </div>
                </div>

                <div className="my-2 p-2 lg:my-4 mx-0 bg-white border border-primary rounded-md dark:bg-dark-bg2">
                    <span className="text-base text-black block my-2 lg:my-4 pr-2 dark:text-dark-text">
                        <i className="fa fa-tags"></i> برچسب ها :
                    </span>

                    {course.tagList.length > 0 ? course.tagList.map((tag, index) => (
                        <Link className="bg-[#e3e7ea] my-1 lg:my-2 mx-1 text-[#1e2f38] py-[3px] text-sm lg:text-base px-2 inline-block dark:bg-dark-bg3 dark:text-dark-text" key={index} to={`/tags/${tag}`}>{tag}</Link>

                    ))
                        : <p className="text-gray-600">این دوره برچسبی ندارد</p>}

                </div>


                {/* <div id="right-box">
                </div> */}

            </div>
        </div>


    );
}

export default SingleCourseSidebar;