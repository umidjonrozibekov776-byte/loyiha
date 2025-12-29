


const password = document.getElementById("password");
const toggle = document.getElementById("togglePassword");

toggle.addEventListener("click", () => {
    if (password.type === "password") {
        password.type = "text";
        toggle.style.color = "#fff";
    } else {
        password.type = "password";
        toggle.style.color = "#888"; 
    }
});
