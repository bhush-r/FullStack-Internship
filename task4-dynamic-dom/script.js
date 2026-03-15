const form = document.getElementById("userForm");
const error = document.getElementById("error");
const userList = document.getElementById("userList");

let users = [];

form.addEventListener("submit", function (e) {

    e.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    error.textContent = "";

    /* Complex validation */

    if (name.length < 3) {
        error.textContent = "Name must be at least 3 characters";
        return;
    }

    if (!email.includes("@")) {
        error.textContent = "Enter valid email address";
        return;
    }

    let strongPassword = /^(?=.*[A-Z])(?=.*[0-9]).{6,}$/;

    if (!strongPassword.test(password)) {
        error.textContent = "Password must contain capital letter and number";
        return;
    }

    /* Add user */

    const user = {
        name,
        email
    };

    users.push(user);

    /* Update DOM */

    updateUserList();

    form.reset();

});

/* Update user list */

function updateUserList() {

    userList.innerHTML = "";

    users.forEach(function (user) {

        let li = document.createElement("li");

        li.textContent = user.name + " - " + user.email;

        userList.appendChild(li);

    });

}

/* Client side routing */

function showPage(page) {

    document.getElementById("formPage").style.display = "none";
    document.getElementById("listPage").style.display = "none";

    document.getElementById(page).style.display = "block";

}