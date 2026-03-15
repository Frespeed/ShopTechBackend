const API = "DispositivosServlet";
const API_CATEGORIAS = "CategoriaServlet";

document.addEventListener("DOMContentLoaded", () => {

    cargarCategorias();   
    cargarDispositivos();

    document
        .getElementById("formDispositivo")
        .addEventListener("submit", guardarDispositivo);

});


// CARGAR CATEGORIAS EN EL SELECT
function cargarCategorias(){

    fetch(API_CATEGORIAS)
    .then(res=>res.json())
    .then(data=>{

        let select = document.getElementById("categoria_id");

        select.innerHTML="";

        data.forEach(c=>{

            select.innerHTML += `
            <option value="${c.id}">
            ${c.nombre}
            </option>
            `;

        });

    });

}


// LISTAR DISPOSITIVOS
function cargarDispositivos() {

    fetch(API)
            .then(res => res.json())
            .then(data => {

                let tabla = document.getElementById("tablaDispositivos");

                tabla.innerHTML = "";

                data.forEach(d => {

                    tabla.innerHTML += `
            
            <tr>

            <td>${d.id}</td>
            <td>${d.nombre}</td>
            <td>${d.marca}</td>
            <td>${d.categoria}</td>
            <td>${d.precio}</td>

            <td>

            <button onclick="editar(${d.id},'${d.nombre}','${d.marca}',${d.categoria_id},${d.precio},'${d.fechaLanzamiento}','${d.descripcion}','${d.imagen}')">
            Editar
            </button>

            <button onclick="eliminar(${d.id})">
            Eliminar
            </button>

            </td>

            </tr>
            `;

                });

            });

}


// GUARDAR O ACTUALIZAR
function guardarDispositivo(e) {

    e.preventDefault();

    const form = document.getElementById("formDispositivo");

    const formData = new FormData(form);

    let id = document.getElementById("id").value;

    if (id === "") {
        formData.append("accion", "agregar");
    } else {
        formData.append("accion", "actualizar");
    }

    fetch(API, {
        method: "POST",
        body: formData
    })
            .then(res => res.text())
            .then(msg => {

                alert(msg);

                form.reset();

                document.getElementById("id").value = "";

                cargarDispositivos();

            });

}


// EDITAR
function editar(id, nombre, marca, categoria_id, precio, fecha, descripcion, imagen) {

    document.getElementById("id").value = id;
    document.getElementById("nombre").value = nombre;
    document.getElementById("marca").value = marca;
    document.getElementById("categoria_id").value = categoria_id;
    document.getElementById("precio").value = precio;
    document.getElementById("fechaLanzamiento").value = fecha;
    document.getElementById("descripcion").value = descripcion;
    document.getElementById("imagen").value = imagen;

}


// ELIMINAR
function eliminar(id) {

    if (!confirm("¿Eliminar dispositivo?"))
        return;

    const formData = new FormData();

    formData.append("accion", "eliminar");
    formData.append("id", id);

    fetch(API, {
        method: "POST",
        body: formData
    })
            .then(res => res.text())
            .then(msg => {

                alert(msg);

                cargarDispositivos();

            });

}