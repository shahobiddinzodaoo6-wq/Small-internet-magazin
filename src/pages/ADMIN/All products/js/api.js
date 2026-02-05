import { showUser,showPagination } from "./dom.js"


let url = "http://localhost:8000/products"


let limit = 5

export async function deletUser(id) {
    try {
        await axios.delete(`${url}/${id}`)
        getUser()
    } catch (error) {
        console.error(error);
    }
}




export default async function getUser(page = 1) {
    try {
        let res = await axios.get(`${url}?_page=${page}&_limit=${limit}`)
        let total = res.headers["x-total-count"]
        showPagination(Math.ceil(total / limit))
        showUser(res.data)
    } catch (error) {
       
    } console.error(error);

}