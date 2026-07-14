import SingleCourseTable from './SingleCourseTable';

const CourseLooper = ({ courses }) => {

    return (

        <>
            {courses.map((course, index) => (
                <SingleCourseTable key={index} course={course} />
            ))}
        </>
    );

}

export default CourseLooper;