const loginForm = document.getElementById("loginForm");
const mensajeError = document.getElementById("mensajeError");

loginForm.addEventListener("submit", (e) => {
    
    e.preventDefault();

    
    const correo = document.getElementById("correo").value;
    const pass = document.getElementById("pass").value;

    
    const datos = new URLSearchParams();
    datos.append("correo", correo);
    datos.append("pass", pass);

    
    fetch('http://localhost:8080/ShopTechBackend/LoginServlet', {
        method: 'POST',
        body: datos,
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded'
        }
    })
    .then(response => response.text()) 
    .then(resultado => {
        
        if (resultado.trim() === "exito") {
            
            window.location.href = "admin.html";
        } else {
            
            mensajeError.style.display = "block";
        }
    })
    .catch(error => {
        console.error("Error de comunicación:", error);
        alert("El servidor Tomcat está apagado o en huelga.");
    });
});