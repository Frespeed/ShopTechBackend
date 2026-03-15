const deviceList = document.getElementById("deviceList");
const searchInput = document.getElementById("searchInput");
const brandFilter = document.getElementById("brandFilter");
const sortSelect = document.getElementById("sortSelect");


let dispositivosGlobales = []; 


function cargarDispositivosDesdeServidor() {
    
    fetch('http://localhost:8080/ShopTechBackend/DispositivosServlet')
        .then(respuesta => respuesta.json()) 
        .then(datosRecibidos => {
            dispositivosGlobales = datosRecibidos; 
            loadBrands(); 
            renderDevices(dispositivosGlobales); 
        })
        .catch(error => {
            console.error("Falla catastrófica al contactar la base de datos:", error);
            deviceList.innerHTML = `<h3 class="text-danger text-center">Error: El servidor Java está apagado.</h3>`;
        });
}


function loadBrands() {
    brandFilter.innerHTML = '<option value="">Todas las marcas</option>';
    
    
    const brands = [...new Set(dispositivosGlobales.map(device => device.marca))]; 

    brands.forEach(brand => {
        const option = document.createElement("option");
        option.value = brand;
        option.textContent = brand;
        brandFilter.appendChild(option);
    });
}


function renderDevices(lista) {
    deviceList.innerHTML = "";

    if(lista.length === 0){
        deviceList.innerHTML = `<h5 class="text-center text-white mt-5">No se encontraron dispositivos.</h5>`;
        return;
    }

    lista.forEach(device => {
        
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
        
        filtrados.sort((a, b) => new Date(b.fechaLanzamiento) - new Date(a.fechaLanzamiento));
    }

    renderDevices(filtrados);
}


searchInput.addEventListener("input", filterDevices);
brandFilter.addEventListener("change", filterDevices);
sortSelect.addEventListener("change", filterDevices);


cargarDispositivosDesdeServidor();

