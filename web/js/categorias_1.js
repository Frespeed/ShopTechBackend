
// URL del servlet
const URL_CATEGORIAS = "http://localhost:8080/ShopTechBackend/CategoriaServlet";


function cargarCategorias() {

    fetch(URL_CATEGORIAS)
            .then(res => res.json())
            .then(data => {

                const tabla = document.getElementById("tablaCategorias");
                tabla.innerHTML = "";

                data.forEach(c => {

                    tabla.innerHTML += `
        <tr>
        <td>${c.id}</td>
        <td>${c.nombre}</td>
        <td>
        <button class="btn btn-primary btn-sm" onclick="editarCategoria(${c.id}, '${c.nombre}')">Editar</button>
        <button class="btn btn-dark btn-sm" onclick="eliminarCategoria(${c.id})">Eliminar</button>
        </td>
        </tr>
        `;
                });

            })
            .catch(error => console.error("Error cargando categorias:", error));
}



function crearCategoria() {

    const nombre = document.getElementById("nombreCategoria").value;

    fetch(URL_CATEGORIAS, {
        method: "POST",
        headers: {
            "Content-Type": "application/x-www-form-urlencoded"
        },
        body: `accion=agregar&nombre=${nombre}`
    })
            .then(res => res.text())
            .then(data => {
                alert(data);

                document.getElementById("nombreCategoria").value = "";

                cargarCategorias();
            })
            .catch(error => console.error("Error creando categoria:", error));
}




function eliminarCategoria(id) {

    if (!confirm("¿Eliminar esta categoria?"))
        return;

    fetch(URL_CATEGORIAS, {
        method: "POST",
        headers: {
            "Content-Type": "application/x-www-form-urlencoded"
        },
        body: `accion=eliminar&id=${id}`
    })
            .then(res => res.text())
            .then(data => {
                alert(data);
                cargarCategorias();
            })
            .catch(error => console.error("Error eliminando categoria:", error));
}


function editarCategoria(id, nombre) {

    let nuevoNombre = prompt("Editar categoria:", nombre);

    if (!nuevoNombre)
        return;

    fetch(URL_CATEGORIAS, {
        method: "POST",
        headers: {
            "Content-Type": "application/x-www-form-urlencoded"
        },
        body: `accion=actualizar&id=${id}&nombre=${nuevoNombre}`
    })
            .then(res => res.text())
            .then(data => {
                alert(data);
                cargarCategorias();
            });

}
window.onload = cargarCategorias;

