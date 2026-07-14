
import axios from "axios"

const baseUrl = "http://localhost:4000"

export const getAllCourseVideo = (courseId) => {
    const url = `${baseUrl}/courses/${courseId}/videos`;
    return axios.get(url)

}

export const createCourseVideo = (video) => {
    const url = `${baseUrl}/uploadvideoes`;
    return axios.post(url, video);
}

// export const editCourseComment = (comment) => {
//     console.log(comment)
//     const url = `${baseUrl}/courses/${comment.courseId}/comments/${comment._id}`;
//     return axios.put(url, comment);
// }

export const deleteCourseVideo = (courseId, videoId) => {
    const url = `${baseUrl}/courses/${courseId}/videos/${videoId}`;
    return axios.delete(url);
}

