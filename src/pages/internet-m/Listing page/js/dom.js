



let box = document.querySelector(".box")


export function showData(users) {
    box.innerHTML = ""

    users.forEach((user) => {
        let div = document.createElement("div")
        div.className = "grid"
        div.innerHTML = `
              <div class="grid2">
                        <img class="grid2Img" style="margin: 9px; width: 300px;  height: 330px; border-radius: 20px; " src="${user.avatar[0]}" alt="">
                    </div>
                    <h1 class="grid2Tex">${user.productName}</h1>
                    <button class="grid2Btn">View
                        Product - <span style="color: #FFA52F;"> $${user.price.regular}</span></button>`

          box.append(div)
    });
}



