
import axios from "axios"

const baseUrl = "http://localhost:4000"

export const getAllCourse = () => {
    const url = `${baseUrl}/courses`;
    return axios.get(url)
}

export const getCourse = (courseId) => {
    const url = `${baseUrl}/courses/${courseId}`;
    return axios.get(url);
}

export const createCourse = (course) => {
    const url = `${baseUrl}/courses`;
    return axios.post(url, course);
}

export const editCourse = (course, courseId) => {
    const url = `${baseUrl}/courses/${courseId}`;
    return axios.put(url, course);
}

export const deleteCourse = (courseId) => {
    const url = `${baseUrl}/courses/${courseId}`;
    return axios.delete(url);
}
