document.getElementById("loginForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const usuario = document.getElementById("usuario").value.trim();
    const contrasena = document.getElementById("contrasena").value.trim();
    const error = document.getElementById("loginError");

    if (usuario === "admin" && contrasena === "1234") {
        window.location.href = "matricula.html";
    } else {
        error.textContent = "Usuario o contraseña incorrectos.";
    }
});

