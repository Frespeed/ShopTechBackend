const loginForm = document.getElementById("loginForm");
const mensajeError = document.getElementById("mensajeError");

loginForm.addEventListener("submit", (e) => {
    // 1. Evitamos que el formulario recargue la página a lo bruto
    e.preventDefault();

    // 2. Capturamos lo que el usuario escribió
    const correo = document.getElementById("correo").value;
    const pass = document.getElementById("pass").value;

    // 3. Empacamos los datos en el formato que Java espera (URL Encoded)
    const datos = new URLSearchParams();
    datos.append("correo", correo);
    datos.append("pass", pass);

    // 4. Hacemos la llamada telefónica al Servlet
    // OJO: Si tu proyecto no se llama ShopTechBackend, cambia esa parte de la URL
    fetch('http://localhost:8080/ShopTechBackend/LoginServlet', {
        method: 'POST',
        body: datos,
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded'
        }
    })
    .then(response => response.text()) // Convertimos la respuesta de Java a texto
    .then(resultado => {
        // 5. Analizamos la respuesta del cadenero
        if (resultado.trim() === "exito") {
            // ¡Nos dejaron pasar! Redirigimos al panel de administración real
            window.location.href = "admin.html";
        } else {
            // Nos rechazaron. Mostramos la alerta roja.
            mensajeError.style.display = "block";
        }
    })
    .catch(error => {
        console.error("Error de comunicación:", error);
        alert("El servidor Tomcat está apagado o en huelga.");
    });
});