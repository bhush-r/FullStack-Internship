async function register() {

    const name = document.getElementById("rname").value;
    const email = document.getElementById("remail").value;
    const password = document.getElementById("rpassword").value;

    const res = await fetch("/api/register", {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({ name, email, password })

    });

    const data = await res.json();

    alert(data.message);

}


async function login() {

    const email = document.getElementById("lemail").value;
    const password = document.getElementById("lpassword").value;

    const res = await fetch("/api/login", {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({ email, password })

    });

    const data = await res.json();

    if (data.token) {

        localStorage.setItem("token", data.token);

        window.location = "dashboard.html";

    } else {

        alert(data.message);

    }

}