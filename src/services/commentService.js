
import axios from "axios"

const baseUrl = "http://localhost:4000"

export const getAllCourseComment = (courseId) => {
    const url = `${baseUrl}/courses/${courseId}/comments`;
    return axios.get(url)

}

export const createCourseComment = (comment) => {
    console.log(comment)
    const url = `${baseUrl}/courses/${comment.courseId}/comments`;
    return axios.post(url, comment);
    
}

export const editCourseComment = (comment) => {
    console.log(comment)
    const url = `${baseUrl}/courses/${comment.courseId}/comments/${comment._id}`;
    return axios.put(url, comment);
}

export const deleteCourseComment = (courseId, commentId) => {
    const url = `${baseUrl}/courses/${courseId}/comments/${commentId}`;
    return axios.delete(url);
}

