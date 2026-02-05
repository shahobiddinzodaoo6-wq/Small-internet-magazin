let url = "http://localhost:8000/"




const form = document.querySelector("form");

form.onsubmit = async (e) => {
  e.preventDefault();
  try {
    const { data } = await axios.get(
      `${url}users?email_like=${form["email"].value}&password_like=${form["password"].value}`,
    );

    if (!!data.length) {
      localStorage.setItem("userMe", JSON.stringify(data[0]));
      location = "../../../../../src/pages/ADMIN/Home/index.html";
    }
    return;
  } catch (error) {
    console.error(error);
  }
};
