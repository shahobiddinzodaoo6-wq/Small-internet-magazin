import { uploderBase64 } from "./config.js"



let url = "http://localhost:8000/products"

let form = document.querySelector("form")
let prevent = document.querySelector(".prevent")
let files = []
let data = JSON.parse(localStorage.getItem("user"))
form["image"].onchange = async () => {
    files = await uploderBase64(form["image"].files[0])
    prevent.src = files
}


form["name"].value = data.productName
form["description"].value = data.description
 form["category"].value = data.categoryId
form["price"].value = data.price.regular
prevent.src = data.avatar[1]





form.onsubmit = async(e) => {
    e.preventDefault()
    let newProduct = {
        productName: form["name"].value,
        description: form["description"].value,
        categoryId: form["category"].value,
        price:{
            regular: form["price"].value
        } ,
        avatar: files
    }
    try {
        await axios.put(`${url}/${data.id}`,newProduct)
        window.location = "../../../../../src/pages/ADMIN/All products"
    } catch (error) {
        console.error(error);
        
    }
}