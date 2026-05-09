const registerForm = document.getElementById("registerForm");

registerForm.addEventListener("submit", function (e) {

    e.preventDefault();

    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const password = document.getElementById("password").value.trim();

    const skills = document.getElementById("skills").value.trim();

    const message = document.getElementById("message");

    // Validation

    if (
        name === "" ||
        email === "" ||
        password === "" ||
        skills === ""
    ) {

        message.style.color = "red";

        message.innerText = "Please fill all fields";

        return;
    }

    // Create user object

    const user = {

        name: name,

        email: email,

        password: password,

        skills: skills.split(",").map(skill =>
            skill.trim()
        ),
        applications: [],

        projects: "",

        resume: "",

        resumeScore: 0,

        placementStatus: "Not Placed"
    };

    // Save in LocalStorage

    // Get Existing Users

    let users =
        JSON.parse(localStorage.getItem("users")) || [];

    // Add New User

    // Check Existing User

    const existingUser =
        users.find(user =>
            user.email === email
        );

    if (existingUser) {

        message.style.color = "red";

        message.innerText =
            "Email already registered";

        return;
    }

    users.push(user);

    // Save Users

    localStorage.setItem(
        "users",
        JSON.stringify(users)
    );

    // Save Current User

    localStorage.setItem(
        "currentUser",
        JSON.stringify(user)
    );
    message.style.color = "green";

    message.innerText = "Registration Successful";

    // Redirect to Login Page

    setTimeout(() => {

        window.location.href = "login.html";

    }, 1500);

});