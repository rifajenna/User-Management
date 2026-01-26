const togglePassword = document.getElementById("togglePassword");
const passwordInput = document.getElementById("password");

togglePassword.addEventListener("click", () => {
  const isPassword = passwordInput.type === "password";

  passwordInput.type = isPassword ? "text" : "password";
  togglePassword.classList.toggle("fa-eye");
  togglePassword.classList.toggle("fa-eye-slash");
});

const toggleConfirmPassword = document.getElementById("toggleConfirmPassword");
const confirmPasswordInput = document.getElementById("confirmPassword");

toggleConfirmPassword.addEventListener("click", () => {
  const isPassword = confirmPasswordInput.type === "password";

  confirmPasswordInput.type = isPassword ? "text" : "password";
  toggleConfirmPassword.classList.toggle("fa-eye");
  toggleConfirmPassword.classList.toggle("fa-eye-slash");
});

async function submitForm() {
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();
  const confirmPassword = document
    .getElementById("confirmPassword")
    .value.trim();

  try {
    const res = await axios.post("/user/signup", {
      name,
      email,
      password,
      confirmPassword,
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
