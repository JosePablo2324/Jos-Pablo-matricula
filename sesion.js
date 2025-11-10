document.getElementById("loginForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const usuario = document.getElementById("usuario").value.trim();
    const contrasena = document.getElementById("contrasena").value.trim();
    const error = document.getElementById("loginError");

    // Usuario y contraseña permitidos
    const userValido = "Admin";
    const passValido = "1234";

    if (usuario === userValido && contrasena === passValido) {
        // Guardo el usuario para usarlo luego en acceso.html
        localStorage.setItem("usuarioActivo", usuario);

        // Redirecciono al área de usuarios
        window.location.href = "acceso.html";
    } else {
        error.textContent = "Usuario o contraseña incorrectos.";
    }
});