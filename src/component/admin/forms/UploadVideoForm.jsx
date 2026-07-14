import { nanoid } from "@reduxjs/toolkit";
import { useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useFormik } from "formik";

import { useParams } from "react-router";
import { createSingleCourseVideo, deleteSingleCourseVideo, fetchCourseVideos } from "../../../reducers/VideoSlice";
import { DeleteAlert } from "../../utils/DeleteAlert";
import Loader from "../../utils/Loader";
import { videoSchema } from "../../../validation/uploadVideoValidation";





const UploadVideoForm = () => {
    const { courseId } = useParams();

    const inputRef = useRef(null);
    const videos = useSelector(state => state.videos.videos)
    const isLoading = useSelector(state => state.videos.isLoading)

    const dispatch = useDispatch();

    // const [videoes, setVideoes] = useState({});

    useEffect(() => {
        dispatch(fetchCourseVideos(courseId))
    }, [])


    const handleSubmitForm = async (myVideo) => {
        try {

            const formData = new FormData();
            formData.append("_id", nanoid());
            formData.append("courseId", courseId);
            formData.append("title", myVideo.video.name.split('.').slice(0, -1).join('.'));
            formData.append("videoes", myVideo.video);
            dispatch(createSingleCourseVideo(formData))
        } catch (error) {
        } finally {

        }


    }



    const clearInput = () => {
        formik.setFieldValue("video", "")
        inputRef.current.value = null;
    }

    const handleDeleteVideo = async (videoId) => {
        dispatch(deleteSingleCourseVideo(JSON.stringify({ courseId, videoId })))
    }


    const formik = useFormik({
        initialValues: {
            video: ""
        },
        validationSchema: videoSchema,
        onSubmit: () => {
            handleSubmitForm(formik.values);
            clearInput()
        }
    })


    return (

        <>

            <div className="overflow-x-scroll px-2">

                <table className="border-collapse w-full text-sm dark:bg-dark-bg2">
                    <thead>
                        <tr>
                            <th scope="col">عنوان ویدئو</th>
                            <th scope="col">نمایش ویدئو</th>
                            <th scope="col">حذف</th>
                        </tr>
                    </thead>
                    <tbody>
                        {

                            videos?.map((video, index) => (
                                <tr key={video._id}>
                                    <td className="flex justify-start items-center">
                                        <span className="bg-[#5bc0de] p-1 ml-1 text-white rounded-sm"
                                        >{index + 1}</span>
                                        {video.title}
                                    </td>
                                    <td className="text-center">
                                        <a
                                            href={`http://localhost:4000/videoes/${video.name}`}
                                            rel="noreferrer"
                                            target="_blank"
                                            className="text-primary"
                                        >
                                            <i className="fa-solid fa-video"></i>
                                        </a>

                                    </td>

                                    <td className="text-center text-red-500">
                                        <button className="hover:scale-110"
                                            onClick={() => { DeleteAlert(handleDeleteVideo, video._id, video.title) }}>
                                            <i className="fa-solid fa-trash"></i>
                                        </button>
                                    </td>
                                </tr>
                            ))
                        }


                    </tbody>

                </table>

            </div >



            {isLoading ? <Loader />
                : null
            }

            <form className="px-2" encType="multipart/form-data" onSubmit={formik.handleSubmit}>
                <input
                    ref={inputRef}
                    type="file"
                    id="video"
                    name="video"
                    onChange={(e) => formik.setFieldValue("video", e.target.files[0])}
                    className="myinput"
                />
                {formik.touched.video && formik.errors.video && (
                    <div className="input-error-message">{formik.errors.video}</div>
                )}

                <button
                    type="submit"
                    className="btn bg-primary "
                    onClick={() => handleSubmitForm()}
                >
                    آپلود ویدئو
                </button>
            </form>

        </>




    );
}

export default UploadVideoForm;