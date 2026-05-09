const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", function (e) {

    e.preventDefault();

    const email = document.getElementById("email").value.trim();

    const password = document.getElementById("password").value.trim();

    const message = document.getElementById("message");

    // Validation

    if (email === "" || password === "") {

        message.style.color = "red";
        message.innerText = "Please fill all fields";

        return;
    }

    // Get user from LocalStorage

    // Get All Users

    const users =
        JSON.parse(localStorage.getItem("users")) || [];

    // Find Matching User

    const storedUser =
        users.find(user =>
            user.email === email &&
            user.password === password
        );

    if (!storedUser) {

        message.style.color = "red";
        message.innerText = "User not found";

        return;
    }

    // Login Check

    if (storedUser) {

        message.style.color = "green";
        message.innerText = "Login Successful";

        // Save login session

        localStorage.setItem("isLoggedIn", true);

        // Save Current Logged User

        localStorage.setItem(
            "currentUser",
            JSON.stringify(storedUser)
        );

        // Simple Admin Check

        if (email === "admin@gmail.com") {

            localStorage.setItem("isAdmin", true);

        } else {

            localStorage.setItem("isAdmin", false);
        }

        // Redirect to dashboard

        setTimeout(() => {
            window.location.href = "dashboard.html";
        }, 1000);

    } else {

        message.style.color = "red";
        message.innerText = "Invalid Email or Password";
    }

});