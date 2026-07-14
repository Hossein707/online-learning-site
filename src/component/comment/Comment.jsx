import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { deleteSingleCourseComment, editSingleCourseComment } from "../../reducers/CommentSlice";
import { getCreationFullDate } from "../utils/dateConvert";
import { DeleteAlert } from "../utils/DeleteAlert";

import defaultImg from "../../image/default-master-img.png"

const Comment = ({ comment, courseId }) => {

    const [contentField, setContentField] = useState()
    const [isActive, setActive] = useState(false);

    const user = useSelector(state => state.users.user)

    const dispatch = useDispatch();

    const editComment = (commentContent) => {
        if (contentField !== comment.content && contentField !== "") {
            dispatch(editSingleCourseComment(commentContent));
            setContentField("")

        }

    }

    // console.log(comment._id)

    const handleDeleteComment = () => {
        dispatch(deleteSingleCourseComment(JSON.stringify({ courseId, commentId: comment._id })))

    }


    const toggleClass = () => {
        setActive(!isActive);
    }

    useEffect(() => {
        return () => {
            setContentField("")
        }
    }, [])

    return (
        <div className="flex flex-col bg-[#f5f5f5] py-2 px-1 border my-2 mx-2 rounded">

            <div className="flex items-center justify-between mb-2">
                <div className="flex gap-1 items-center">
                    <img className="h-9 w-9 rounded-full" src={defaultImg} alt="" />
                    <div>
                        <h3 className="text-black text-xs">{comment.name}</h3>
                        <span className="text-[#008500] text-xs">{getCreationFullDate(comment.createdAt)}</span>
                    </div>

                </div>

                <span className="text-primary text-sm">Reply <i className="fa fa-reply"></i></span>
            </div>

            <div className="flex flex-col items-center gap-2">
                <div className="text-sm mr-5 self-start">
                    <p className="inline-block ">{comment.content}</p>
                    {user?.isAdmin
                        ? <>
                            <i onClick={toggleClass} className="fa fa-edit text-orange-600 mx-2"></i>
                            <i className="fa fa-trash text-[#ff0000]" onClick={() => { DeleteAlert(handleDeleteComment, comment._id, comment.name) }}></i></>
                        : null}

                </div>

                <textarea
                    className={isActive ? "w-11/12 my-0 mx-auto block text-sm" : "hidden"}
                    type="text"
                    value={contentField}
                    onChange={(e) => setContentField(e.target.value)}
                />
                <button
                    onClick={() => editComment({ courseId, _id: comment._id, content: contentField })}
                    className={isActive ? "w-20 py-1 px-2 bg-orange-600 text-white text-sm border-white rounded transition-all hover:w-28" : "hidden"}>
                    ویرایش
                </button>

            </div>

        </div>
    );
}

export default Comment;