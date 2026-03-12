const form = document.getElementById("deviceForm");
const tableBody = document.getElementById("devicesTableBody");


const URL_API = 'http://localhost:8080/ShopTechBackend/DispositivosServlet';


function renderTable() {
    fetch(URL_API)
        .then(respuesta => respuesta.json())
        .then(lista => {
            tableBody.innerHTML = ""; 
            
            lista.forEach(d => {
                const tr = document.createElement("tr");
                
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


form.addEventListener("submit", (e) => {
    e.preventDefault(); 

    
    const datos = new URLSearchParams();
    
    
    datos.append("accion", "agregar"); 
    
    
    datos.append("nombre", document.getElementById("name").value.trim());
    datos.append("marca", document.getElementById("brand").value.trim());
    datos.append("tipo", document.getElementById("type").value);
    datos.append("precio", document.getElementById("price").value);
    datos.append("fechaLanzamiento", document.getElementById("releaseDate").value);
    datos.append("descripcion", document.getElementById("description").value.trim());
    datos.append("imagen", document.getElementById("image").value.trim());

    
    fetch(URL_API, {
        method: 'POST',
        body: datos,
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
    })
    .then(respuesta => respuesta.text())
    .then(mensaje => {
        alert("✅ " + mensaje); 
        form.reset(); 
        renderTable(); 
    })
    .catch(error => console.error("Error al guardar dispositivo:", error));
});



window.deleteDevice = function(id) {
    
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
        renderTable();
    })
    .catch(error => console.error("Error al eliminar dispositivo:", error));
};


renderTable();
