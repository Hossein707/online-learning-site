import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
// import { CustomNumeralNumericFormat } from "../Utils/Price";
// import { deleteSingleCourse } from "../../reducers/CourseSlice";
// import { confirm } from './../Utils/alert';
// import { useEffect } from "react";
// import { fetchCourseComments } from "../../reducers/CommentSlice";
// import { deleteCourseComment } from "../../services/commentService";
import { deleteSingleCourse } from './../../../reducers/CourseSlice';
import { DeleteAlert } from "../../utils/DeleteAlert";
import CustomNumeralNumericFormat from "../../utils/Price";

const SingleCourseTable = ({ course }) => {

    // const comments = useSelector(state => state.comments.comments.filter(comment => comment.courseId === course._id));
    // console.log(comments)

    const navigate = useNavigate();
    const dispatch = useDispatch();

    // useEffect(() => {
    //     // dispatch(fetchCourseComments())
    // }, [])

    const navigateForEdit = (courseId) => {
        navigate(`/admin/edit-course/${courseId}`);
    }
    const navigateForVideoUpload = (courseId) => {
        navigate(`/admin/video-upload/${courseId}`);
    }
    const handleDeleteCourse = (courseId) => {
        dispatch(deleteSingleCourse(courseId))
    }

    return (

        <tr>
            <td className="dark:text-light-bg2" scope="row" > {course?.title}</td >
            <td className="text-center" scope="row">
                {course.image
                    ? <a
                        href={`http://localhost:4000/images/course/${course?.image}`}
                        rel="noreferrer"
                        target="_blank"
                        className="text-primary"
                    >
                        <i className="fa-solid fa-image"></i>
                    </a>
                    : <p className="dark:text-dark-text">تصویری ندارد</p>
                }

            </td>
            <td className="dark:text-light-bg2" scope="row">
                {course?.price === 0 || course?.price === null
                    ? "رایگان"
                    :
                    <CustomNumeralNumericFormat
                        value={course?.price}
                        thousandSeparator=","
                        suffix={' تومان'}
                    />

                }
            </td>
            <td className="text-center text-primary" scope="row">
                <button className="hover:scale-110" onClick={() => navigateForVideoUpload(course?._id)}>
                    <i className="fa-solid fa-video"></i>
                </button>
            </td>
            <td className="text-center text-orange-400" scope="row">
                <button className="hover:scale-110" onClick={() => navigateForEdit(course?._id)}>
                    <i className="fa-solid fa-pen-to-square"></i>
                </button>
            </td>
            <td className="text-center text-red-500" scope="row">
                <button className="hover:scale-110" onClick={() => { DeleteAlert(handleDeleteCourse, course?._id, course?.title) }}>
                    <i className="fa-solid fa-trash"></i>
                </button>
            </td>
        </tr >
    );
}

export default SingleCourseTable;