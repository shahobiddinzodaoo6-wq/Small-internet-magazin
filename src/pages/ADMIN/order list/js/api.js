import { showUser,showPagination } from "./dom.js"




let url = "http://localhost:8000/orders"



let limit = 4

export default async function getUser(page = 1) {
    try {
        let res = await axios.get(`${url}?_page=${page}&_limit=${limit}`)
        let total = res.headers["x-total-count"]
        showPagination(Math.ceil(total / limit))
        showUser(res.data)
    } catch (error) {
       
    } console.error(error);

}