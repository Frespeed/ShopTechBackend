const deviceList = document.getElementById("deviceList");
const searchInput = document.getElementById("searchInput");
const brandFilter = document.getElementById("brandFilter");
const sortSelect = document.getElementById("sortSelect");

// Nuestra nueva "memoria RAM" local. Aquí guardaremos lo que el mesero de Java nos traiga.
let dispositivosGlobales = []; 

// ==========================================
// 1. EL TELÉFONO ROJO: Conectando con Java
// ==========================================
function cargarDispositivosDesdeServidor() {
    // Usamos fetch() para hacer una petición GET a tu Servlet en Tomcat
    fetch('http://localhost:8080/ShopTechBackend/DispositivosServlet')
        .then(respuesta => respuesta.json()) // Tomcat nos responde en texto, lo convertimos a JSON
        .then(datosRecibidos => {
            dispositivosGlobales = datosRecibidos; // Guardamos los datos en la variable global
            loadBrands(); // Construimos el filtro de marcas
            renderDevices(dispositivosGlobales); // Pintamos las tarjetas en la pantalla
        })
        .catch(error => {
            console.error("Falla catastrófica al contactar la base de datos:", error);
            deviceList.innerHTML = `<h3 class="text-danger text-center">Error: El servidor Java está apagado.</h3>`;
        });
}

// ==========================================
// 2. Extraer marcas únicas para el filtro
// ==========================================
function loadBrands() {
    brandFilter.innerHTML = '<option value="">Todas las marcas</option>';
    
    // Ojo: Usamos "marca" porque así lo llamaste en tu clase Dispositivo.java
    const brands = [...new Set(dispositivosGlobales.map(device => device.marca))]; 

    brands.forEach(brand => {
        const option = document.createElement("option");
        option.value = brand;
        option.textContent = brand;
        brandFilter.appendChild(option);
    });
}

// ==========================================
// 3. Pintar el HTML de las tarjetas
// ==========================================
function renderDevices(lista) {
    deviceList.innerHTML = "";

    if(lista.length === 0){
        deviceList.innerHTML = `<h5 class="text-center text-white mt-5">No se encontraron dispositivos.</h5>`;
        return;
    }

    lista.forEach(device => {
        // Nota: Cambiamos las variables para que coincidan con los atributos de tu modelo Java
        // device.image -> device.imagen
        // device.price -> device.precio
        // device.name -> device.nombre
        deviceList.innerHTML += `
            <div class="col-md-4 mb-4">
                <div class="card">
                    <img src="${device.imagen}" class="card-img-top" alt="${device.nombre}">
                    <div class="card-body">
                        <h5 class="card-title">${device.nombre}</h5>
                        <p>${device.marca}</p>
                        <p>$${device.precio.toLocaleString('es-CO')}</p> 
                        <a href="detail.html?id=${device.id}" class="btn btn-primary">Ver detalle</a>
                    </div>
                </div>
            </div>
        `;
    });
}

// ==========================================
// 4. El motor de búsqueda y filtros
// ==========================================
function filterDevices() {
    let filtrados = [...dispositivosGlobales];

    const searchText = searchInput.value.toLowerCase();
    const selectedBrand = brandFilter.value;
    const sortValue = sortSelect.value;

    if (searchText) {
        filtrados = filtrados.filter(d => d.nombre.toLowerCase().includes(searchText));
    }

    if (selectedBrand) {
        filtrados = filtrados.filter(d => d.marca === selectedBrand);
    }

    if (sortValue === "price") {
        filtrados.sort((a, b) => a.precio - b.precio);
    }

    if (sortValue === "date") {
        // Comparamos por el atributo fechaLanzamiento de Java
        filtrados.sort((a, b) => new Date(b.fechaLanzamiento) - new Date(a.fechaLanzamiento));
    }

    renderDevices(filtrados);
}

// Escuchamos los cambios en los inputs
searchInput.addEventListener("input", filterDevices);
brandFilter.addEventListener("change", filterDevices);
sortSelect.addEventListener("change", filterDevices);

// Al cargar la página, llamamos inmediatamente al servidor
cargarDispositivosDesdeServidor();

