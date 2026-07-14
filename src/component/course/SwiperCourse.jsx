
import { SwiperSlide, Swiper } from "swiper/react";
import 'swiper/css';
import Course from "./Course";


const SwiperCourse = ({ courses }) => {



    return (

        <>
            <Swiper
                breakpoints={{
                    0: { slidesPerView: 2,spaceBetween:"0" },
                    480: { slidesPerView: 3 },
                    640: { slidesPerView: 2 },
                    768: { slidesPerView: 2 },
                    992: { slidesPerView: 3 },
                    1200: { slidesPerView: 4 },
                }}

                spaceBetween={15}
            >
                {courses.length > 0
                    ? courses.map((course, index) => (
                        <SwiperSlide >

                            <Course key={index} course={course} />


                        </SwiperSlide>
                    ))
                    : (
                        <>
                            <h2 className="dark:text-dark-text" style={{ marginBottom: "30px" }}>پستی برای نمایش موجود نیست</h2>
                        </>
                    )}
            </Swiper>
        </>


    );
}

export default SwiperCourse;