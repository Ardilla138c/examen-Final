// Arreglo para guardar los usuarios (se inicializa desde localStorage si existe)
let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

const form = document.getElementById("formRegistro");
const mensaje = document.getElementById("mensaje");
const listaUsuarios = document.getElementById("listaUsuarios");
const contador = document.getElementById("contador");

// Mostrar usuarios al cargar la página
mostrarUsuarios();

form.addEventListener("submit", function (e) {
  e.preventDefault(); // Evita que se recargue la página

  const nombre = document.getElementById("nombre").value.trim();
  const correo = document.getElementById("correo").value.trim();
  const password = document.getElementById("password").value.trim();
  const genero = document.getElementById("genero").value;

  // Validaciones
  if (nombre === "" || correo === "" || password === "" || genero === "") {
    mensaje.textContent = "⚠️ Todos los campos son obligatorios.";
    mensaje.style.color = "red";
    return;
  }

  if (!correo.includes("@")) {
    mensaje.textContent = "⚠️ El correo debe tener @.";
    mensaje.style.color = "red";
    return;
  }

  if (password.length < 6) {
    mensaje.textContent = "⚠️ La contraseña debe tener al menos 6 caracteres.";
    mensaje.style.color = "red";
    return;
  }

  // Crear nuevo usuario
  const nuevoUsuario = { nombre, correo, genero };

  // Agregarlo al arreglo
  usuarios.push(nuevoUsuario);

  // Guardar en localStorage
  localStorage.setItem("usuarios", JSON.stringify(usuarios));

  // Mostrar mensaje de éxito
  mensaje.textContent = "✅ Usuario registrado correctamente.";
  mensaje.style.color = "green";

  // Limpiar el formulario
  form.reset();

  // Mostrar en la tabla
  mostrarUsuarios();
});

function mostrarUsuarios() {
  listaUsuarios.innerHTML = ""; // Limpiar la tabla

  if (usuarios.length === 0) {
    listaUsuarios.innerHTML = `<tr><td colspan="3">No hay usuarios registrados.</td></tr>`;
  } else {
    usuarios.forEach((u) => {
      const fila = `<tr><td>${u.nombre}</td><td>${u.correo}</td><td>${u.genero}</td></tr>`;
      listaUsuarios.innerHTML += fila;
    });
  }

  
  contador.textContent = `Total de usuarios registrados: ${usuarios.length}`;
}
