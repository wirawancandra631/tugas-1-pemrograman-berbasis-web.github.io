const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const formLogin = document.getElementById("form-login");

function handleLogin() {
  const userLogin = dataPengguna.find((user) => {
    return (
      user.email === emailInput.value && user.password === passwordInput.value
    );
  });
  if (userLogin) {
    window.location.href = "https://wirawancandra631.github.io/tugas-1-pemrograman-berbasis-web.github.io/dashboard.html";
  } else {
    alert("Login gagal perikasa email dan password");
  }
}
formLogin.addEventListener("submit", function (event) {
  event.preventDefault();
  handleLogin();
});
