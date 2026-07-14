import teacherImg from "../../image/9897109.webp"

const AboutUs = () => {


    return (
        <>
        <div className="p-6 text-center">
            <img className="mb-4 mx-auto" src={teacherImg} alt="" />
            <p className="text-base lg:text-lg mb-1 lg:mb-3 font-bold dark:text-dark-text">تدریس در خودآموز</p>
            <p className="text-sm lg:text-base text-light-black mb-2 lg:mb-4 dark:text-dark-text2">برای همکاری  و تدریس در خودآموز به ما بپیوندید</p>
            <button className="bg-primary p-2 rounded-lg text-sm lg:text-base text-white hover:scale-105 hover:cursor-pointer transition-all">تدریس در خودآموز</button>
        </div>
        </>
    )
}

export default AboutUs;