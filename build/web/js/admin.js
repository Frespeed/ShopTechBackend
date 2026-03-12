const form = document.getElementById("deviceForm");
const tableBody = document.getElementById("devicesTableBody");

// La dirección de nuestro "Mesero" de Java. 
// OJO: Verifica que el nombre de tu proyecto sea 'ShopTechBackend' en la URL.
const URL_API = 'http://localhost:8080/ShopTechBackend/DispositivosServlet';

// ==========================================
// 1. R (READ): Cargar la tabla desde MySQL
// ==========================================
function renderTable() {
    fetch(URL_API)
        .then(respuesta => respuesta.json())
        .then(lista => {
            tableBody.innerHTML = ""; // Limpiamos la tabla antes de rellenarla
            
            lista.forEach(d => {
                const tr = document.createElement("tr");
                // Insertamos los datos usando los nombres exactos que nos devuelve el JSON de Java
                tr.innerHTML = `
                  <td>${d.id}</td>
                  <td>${d.nombre}</td>
                  <td>${d.marca}</td>
                  <td>${d.tipo}</td>
                  <td>$${d.precio.toLocaleString('es-CO')}</td>
                  <td>${d.fechaLanzamiento}</td>
                  <td>
                    <button class="btn btn-sm btn-danger" onclick="deleteDevice(${d.id})">Eliminar</button>
                  </td>
                `;
                tableBody.appendChild(tr);
            });
        })
        .catch(error => console.error("Error al cargar la tabla de administración:", error));
}

// ==========================================
// 2. C (CREATE): Guardar un nuevo dispositivo
// ==========================================
form.addEventListener("submit", (e) => {
    e.preventDefault(); // Evita que la página parpadee y se recargue

    // Empacamos los datos del formulario. 
    // Usamos URLSearchParams para que Java los pueda leer con request.getParameter()
    const datos = new URLSearchParams();
    
    // Nuestro parámetro secreto para que el Servlet sepa qué hacer
    datos.append("accion", "agregar"); 
    
    // Los datos del producto
    datos.append("nombre", document.getElementById("name").value.trim());
    datos.append("marca", document.getElementById("brand").value.trim());
    datos.append("tipo", document.getElementById("type").value);
    datos.append("precio", document.getElementById("price").value);
    datos.append("fechaLanzamiento", document.getElementById("releaseDate").value);
    datos.append("descripcion", document.getElementById("description").value.trim());
    datos.append("imagen", document.getElementById("image").value.trim());

    // Enviamos el paquete a la cocina
    fetch(URL_API, {
        method: 'POST',
        body: datos,
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
    })
    .then(respuesta => respuesta.text())
    .then(mensaje => {
        alert("✅ " + mensaje); // Debería decir "Dispositivo guardado en MySQL con exito"
        form.reset(); // Limpiamos el formulario
        renderTable(); // Refrescamos la tabla para ver el producto recién nacido
    })
    .catch(error => console.error("Error al guardar dispositivo:", error));
});

// ==========================================
// 3. D (DELETE): Eliminar un dispositivo
// ==========================================
// Lo ponemos en el objeto 'window' para que el botón HTML lo encuentre
window.deleteDevice = function(id) {
    // Medida de seguridad básica antes de invocar la guillotina digital
    if (!confirm("¿Seguro que quieres eliminar este dispositivo? Recuerda que en MySQL no hay Ctrl+Z.")) {
        return; 
    }

    const datos = new URLSearchParams();
    datos.append("accion", "eliminar");
    datos.append("id", id);

    fetch(URL_API, {
        method: 'POST',
        body: datos,
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
    })
    .then(respuesta => respuesta.text())
    .then(mensaje => {
        alert("🗑️ " + mensaje);
        renderTable(); // Refrescamos la tabla para confirmar la baja
    })
    .catch(error => console.error("Error al eliminar dispositivo:", error));
};

// Arrancamos la máquina pintando la tabla al cargar la página
renderTable();
