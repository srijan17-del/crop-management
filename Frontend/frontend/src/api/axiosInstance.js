import axios from "axios";
import { store } from "../store/store";

const cropApi = axios.create({
    baseURL:"http://localhost:8087",
})

cropApi.interceptors.request.use((config) => {
    const state = store.getState();
    const token = state.login.Token;
    if(token){
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
},
(error)=>{
    return Promise.reject(error); 
}
)

export {cropApi};