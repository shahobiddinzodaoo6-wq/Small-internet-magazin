import getUser from "./api.js";
import { deletUser } from "./api.js";

let box = document.querySelector(".box")
let pagination = document.querySelector(".pagination")

export function showUser(users) {
    box.innerHTML = ""

    users.forEach((user) => {
        let div = document.createElement("div")
        div.className = "grid"
        div.innerHTML = `
        
                    <div style="display: flex; justify-content: center; gap: 20px; margin-top: 10px;">
                        <img style="width: 100px; height: 100px; border-radius: 20px; margin-top: 20px;" src="${user.avatar[1]}" alt="">
                        <div style="margin-top: 20px;">
                            <h1 style="font-size: 20px; font-weight: 100;">${user.productName}</h1>
                            <p style="color: gray;">${user.categoryId}</p>

                            <h1 style="font-size: 15px; font-weight: 100;">$${user.price.regular}</h1>
                        </div>
                    </div>
                    <h1 style="font-size: 15px; font-weight: 100; margin: 5px;">Summary</h1>
                    <p style="margin-left: 10px;">${user.description}</p>
                    <div>
                        <button class="edit" style="width: 70px; height: 30px; border-radius: 10px; background-color: rgb(22, 134, 247); color: white; border: none; margin-top: 20px; margin-left: 20px;">Edit</button>
                        <button class="delet" style="width: 70px; height: 30px; border-radius: 10px; background-color: red; color: white; border: none;">Delete</button>
                    </div>`
                    let edit = div.querySelector(".edit")
                    edit.onclick = () => {
                        localStorage.setItem("user",JSON.stringify(user))
                        window.location = "../../../../../src/pages/ADMIN/Edit product/index.html"
                        
                    }


                    let delet = div.querySelector(".delet")
                    let deletModal = document.querySelector(".deletModal")

                    delet.onclick = () => {
                        deletModal.showModal()
                        let yes = document.querySelector(".yes")
                        yes.onclick = () => {
                            deletUser(user.id)
                            deletModal.close()
                        }
                    }

        box.append(div)
    });
}





export function showPagination(qty) {
    pagination.innerHTML = ""
    for (let i = 1; i <= qty; i++) {
        let btns = document.createElement("button")

        btns.innerHTML = i
        btns.className = "btns"
        btns.onclick = () => {
            getUser(i)
        }

        pagination.append(btns)
    }
}


let plus = document.querySelector(".plus")

plus.onclick = () => {
    window.location = "../../../../../src/pages/ADMIN/Add product/index.html"
}

