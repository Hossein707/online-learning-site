
import axios from "axios"

const baseUrl = "http://localhost:4000"

export const getAllUser = () => {
    const url = `${baseUrl}/users`;
    return axios.get(url)

}

export const getUser = (userId) => {
    const url = `${baseUrl}/users/${userId}`;
    return axios.get(url);

}

export const createUser = (user) => {
    const url = `${baseUrl}/users`;
    return axios.post(url, user);
}

export const editUser = (user, userId) => {
    const url = `${baseUrl}/users/${userId}`;
    return axios.put(url, user);
}

export const deleteUser = (userId) => {
    const url = `${baseUrl}/users/${userId}`;
    return axios.delete(url);
}

export const registerUser = (user) => {
    const url = "http://localhost:4000/register"
    return axios.post(url, user);
}

export const loginUser = (user) => {
    const url = "http://localhost:4000/login"
    return axios.post(url, user);
}

export const purchase = (cartArray) => {
    console.log(cartArray)
    const url = "http://localhost:4000/purchaseCourse"
    return axios.post(url, cartArray);
}