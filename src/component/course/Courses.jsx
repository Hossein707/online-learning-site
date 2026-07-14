import Course from "./Course";


const Courses = ({ courses }) => {



    return (

        <>

            {courses.length > 0 ? courses.map((course, index) => (
                <Course key={index} course={course} />
            ))
                : (
                    <>

                        <h2 className="dark:text-dark-text" style={{ marginBottom: "30px" }}>پستی برای نمایش موجود نیست</h2>

                    </>
                )}
        </>


    );
}

export default Courses;