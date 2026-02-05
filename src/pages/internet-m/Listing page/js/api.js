import { showData } from "./dom.js"


let url = "http://localhost:8000/products"


export async function getUser() {
    try {
        let { data } = await axios.get(url)

        showData(data)
    } catch (error) {
        console.error(error);
    }
}