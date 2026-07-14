
import axios from "axios"

const baseUrl = "http://localhost:4000"

export const getAllMasters = () => {
    const url = `${baseUrl}/masters`;
    return axios.get(url)

}

export const getMaster=(masterId)=>{
    const url=`${baseUrl}/masters/${masterId}`;
    return axios.get(url);

}

export const createMaster=(master)=>{
    const url = `${baseUrl}/masters`;
    return axios.post(url,master);
}

export const editMaster=(master,masterId)=>{
    const url = `${baseUrl}/masters/${masterId}`;
    return axios.put(url,master);
}

export const deleteMaster=(masterId)=>{
    const url = `${baseUrl}/masters/${masterId}`;
    return axios.delete(url);
}