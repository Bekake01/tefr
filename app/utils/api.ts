import axios from "axios";
import { navigateTo } from "#app";
const api = axios.create({
    baseURL: "https://tapi.qurbonovschool.uz",
    // baseURL: "http://localhost:4000",
    withCredentials: true,
})
// api.interceptors.request.use(
//     (config) => {
//         const mytoken = useCookie('token')
//         if (mytoken) {
//             config.headers.Authorization = `Bearer ${mytoken.value}`;
//         }
//         return config;
//     },
//     (error) => {
//         return Promise.reject(error);
//   this is my comment
//     }
// )
api.interceptors.response.use(
    response => response,
    error => {
        if (error.response) {
            if (error.response.status === 401) {
                navigateTo('/login');
            }
        }
        return new Promise(() => {});
    }
)
export default api;