// Check Login

const isLoggedIn =
    localStorage.getItem("isLoggedIn");

if (!isLoggedIn) {

    window.location.href = "login.html";
}

// Get User

const user =
    JSON.parse(localStorage.getItem("currentUser"));

// Display Basic Details

document.getElementById("studentName")
    .innerText = user.name;

document.getElementById("studentEmail")
    .innerText = user.email;

// Display Skills

const skillsContainer =
    document.getElementById("skillsContainer");

(user.skills || []).forEach(skill => {

    const skillTag =
        document.createElement("span");

    skillTag.classList.add("skill-tag");

    skillTag.innerText = skill.trim();

    skillsContainer.appendChild(skillTag);

});

// Existing Data

document.getElementById("projectsInput")
    .value = user.projects || "";

document.getElementById("resumeInput")
    .value = user.resume || "";

// Save Profile

const saveBtn =
    document.getElementById("saveBtn");

saveBtn.addEventListener("click", () => {

    const projects =
        document.getElementById("projectsInput")
            .value;

    const resume =
        document.getElementById("resumeInput")
            .value;

    // Update User

    user.projects = projects.trim();

    user.resume = resume.trim();

    // Save in LocalStorage

// Save Current User

localStorage.setItem(
    "currentUser",
    JSON.stringify(user)
);

// Update Users Array

let users =
    JSON.parse(localStorage.getItem("users")) || [];

users = users.map(existingUser => {

    if (existingUser.email === user.email) {

        return user;
    }

    return existingUser;
});

// Save Updated Users

localStorage.setItem(
    "users",
    JSON.stringify(users)
);

    // Message

    const message =
        document.getElementById("message");

    message.style.color = "green";

    message.innerText =
        "Profile Updated Successfully";

});