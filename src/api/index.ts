import axios from "axios";

export const api = axios.create({
    baseURL:"https://carbackend-production-c050.up.railway.app/"
})