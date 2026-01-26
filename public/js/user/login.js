const togglePassword = document.getElementById("togglePassword");
const passwordInput = document.getElementById("password");

togglePassword.addEventListener("click", () => {
  const isPassword = passwordInput.type === "password";

  passwordInput.type = isPassword ? "text" : "password";
  togglePassword.classList.toggle("fa-eye");
  togglePassword.classList.toggle("fa-eye-slash");
});

async function userLogin() {
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  console.log(email,password)

  try {
    const res = await axios.post("/user/login", {
      email,
      password,
    });

  if (res.data.success) {
      window.location.href = res.data.redirect;
    }
  } catch (err) {
    const error = err.response?.data;

    console.log(error);

    const errorBox = document.getElementById("error");

    errorBox.style.display = "flex";

    errorBox.innerText = error?.message || "Something went wrong. Try again.";

    setTimeout(() => {
      errorBox.style.display = "none";
    }, 5000);
  }
}
