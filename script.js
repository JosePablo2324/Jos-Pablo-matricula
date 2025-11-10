let contadorMatricula = 1;

const form = document.getElementById("matriculaForm");
const tablaBody = document.getElementById("tablaBody");
const errorMsg = document.getElementById("errorMsg");

function capitalizar(texto) {
    return texto.replace(/\b\w/g, l => l.toUpperCase());
}

function formatearFecha(fecha) {
    if (!fecha) return "";
    const f = new Date(fecha);
    const dia = String(f.getDate()).padStart(2, "0");
    const mes = String(f.getMonth() + 1).padStart(2, "0");
    const año = f.getFullYear();
    return `${dia}/${mes}/${año}`;
}

function formatearTelefono(tel) {
    return tel.replace(/[^0-9]/g, "").replace(/(\d{4})(\d{4})/, "$1-$2");
}

form.addEventListener("submit", function (e) {
    e.preventDefault();

    let nombre = document.getElementById("nombre").value.trim();
    let cedula = document.getElementById("cedula").value.trim();
    let nacimiento = document.getElementById("nacimiento").value;
    let grado = document.getElementById("grado").value;
    let encargado = document.getElementById("encargado").value.trim();
    let telefono = document.getElementById("telefono").value.trim();
    let correo = document.getElementById("correo").value.trim();
    let seccion = document.querySelector("input[name='seccion']:checked").value;

    if (!nombre || !cedula || !encargado || !telefono) {
        errorMsg.textContent = "Complete todos los campos obligatorios.";
        return;
    }

    errorMsg.textContent = "";

    // Nuevas funciones agregadas
    nombre = capitalizar(nombre);
    encargado = capitalizar(encargado);
    telefono = formatearTelefono(telefono);
    nacimiento = formatearFecha(nacimiento);
    correo = correo.toLowerCase();

    const fila = document.createElement("tr");
    fila.innerHTML = `
        <td>${contadorMatricula++}</td>
        <td>${nombre}</td>
        <td>${cedula}</td>
        <td>${nacimiento}</td>
        <td>${grado}</td>
        <td>${encargado}</td>
        <td>${telefono}</td>
        <td>${correo}</td>
        <td>${seccion}</td>
    `;

    tablaBody.appendChild(fila);
    form.reset();
});

// Botón limpiar
const limpiarBtn = document.getElementById("limpiarBtn");
limpiarBtn.addEventListener("click", () => {
    form.reset();
    errorMsg.textContent = "";
});