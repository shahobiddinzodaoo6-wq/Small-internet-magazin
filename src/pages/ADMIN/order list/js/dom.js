import getUser from "./api.js";

let tbody = document.querySelector(".tbody")
let pagination = document.querySelector(".pagination")


export function showUser(users) {
    tbody.innerHTML = ""
    users.forEach((user) => {
        let tr = document.createElement("tr")

        tr.innerHTML = `
          <td><input type="checkbox" style="width: 26px; height: 26px;"></td>
                        <td>    Adidas Ultra boost</td>
                        <td>#${user.id}</td>
                        <td>${user.orderDate}</td>
                        <td>
                            <div style="display: flex; gap: 10px;">
                                <img style="width: 60px; height: 60px; border-radius: 50%; " src="${user.avatar}" alt="">
                                <h1 style="font-size: 15px; font-weight: 100; margin-top: 10px;">${user.paymentMethod}</h1>
                            </div>
                        </td>
                        <td> <p class="${user.status ? "Delivered" : "Canceled"}">${user.status ? "Delivered" : "Canceled"}</p></td>
                        <td>$${user.amount}</td>`


            tbody.append(tr)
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

