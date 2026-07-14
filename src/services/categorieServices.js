
import axios from "axios"

const baseUrl = "http://localhost:4000"

export const getAllCategories = () => {
    const url = `${baseUrl}/categories`;
    return axios.get(url)

}

export const getCategorie=(categorieId)=>{
    const url=`${baseUrl}/categories/${categorieId}`;
    return axios.get(url);

}

export const createCategorie=(categorie)=>{
    const url = `${baseUrl}/categories`;
    return axios.post(url,categorie);
}

export const editCategorie=(categorie,categorieId)=>{
    const url = `${baseUrl}/categories/${categorieId}`;
    return axios.put(url,categorie);
}

export const deleteCategorie=(categorieId)=>{
    const url = `${baseUrl}/categories/${categorieId}`;
    return axios.delete(url);
}