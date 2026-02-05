import { showUser } from "./dom.js"




let url = "http://localhost:8000/orders"


export default async function getUser() {
    let { data } = await axios.get(url)
    showUser(data)
}