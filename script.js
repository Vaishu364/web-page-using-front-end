function login() {
    var user = document.getElementById("username").value;
    var pass = document.getElementById("password").value;

    if (user === "vaishu" && pass === "249") {
        window.location.href = "dashboard.html";
    } else {
        document.getElementById("error").innerText =
        "Wrong Username or Password";
    }
}
