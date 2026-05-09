const logoutBtn =
    document.getElementById("logoutBtn");

if (logoutBtn) {

    logoutBtn.addEventListener("click", () => {

        localStorage.removeItem("isLoggedIn");

        localStorage.removeItem("isAdmin");

        window.location.href = "login.html";
    });
}