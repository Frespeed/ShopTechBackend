const detailContainer = document.getElementById("deviceDetail");
const commentsList = document.getElementById("commentsList");
const commentForm = document.getElementById("commentForm");

// La ruta hacia tu mesero de Java
const URL_API = 'http://localhost:8080/ShopTechBackend/DispositivosServlet';

// Obtenemos el ID de la URL (ej: detail.html?id=2)
function getDeviceIdFromURL() {
  const params = new URLSearchParams(window.location.search);
  return parseInt(params.get("id"));
}

const deviceId = getDeviceIdFromURL();

// ==========================================
// 1. Leer el dispositivo desde el Servidor Java
// ==========================================
function renderDetail() {
  fetch(URL_API)
    .then(respuesta => respuesta.json())
    .then(lista => {
        // Buscamos en la lista que nos dio Java el dispositivo exacto
        const device = lista.find(d => d.id === deviceId);

        if (!device) {
          detailContainer.innerHTML = `<p class="text-danger text-center fs-4 mt-5">Dispositivo no encontrado en la base de datos.</p>`;
          return;
        }

        // Pintamos el HTML con las variables del Modelo de Java (imagen, nombre, precio, etc.)
        detailContainer.innerHTML = `
          <div class="col-md-5">
            <img src="${device.imagen}" class="img-fluid rounded shadow" alt="${device.nombre}">
          </div>
          <div class="col-md-7 mt-3 mt-md-0">
            <h2 class="titu" style="text-align: left; font-size: 3em;">${device.nombre}</h2>
            <p class="fs-5"><strong>Marca:</strong> ${device.marca}</p>
            <p class="fs-5"><strong>Tipo:</strong> ${device.tipo}</p>
            <p class="fs-4 text-info"><strong>Precio:</strong> $${device.precio.toLocaleString('es-CO')}</p>
            <p><strong>Fecha lanzamiento:</strong> ${device.fechaLanzamiento}</p>
            <p class="mt-4">${device.descripcion}</p>
          </div>
        `;
    })
    .catch(error => {
        console.error("Error conectando con Java:", error);
        detailContainer.innerHTML = `<p class="text-danger text-center mt-5">Error de conexión: El servidor Tomcat está apagado.</p>`;
    });
}

// ==========================================
// 2. Sistema de Comentarios (Mantenido en LocalStorage)
// ==========================================
function getCommentsKey() {
  return `comments_device_${deviceId}`;
}

function loadComments() {
  return JSON.parse(localStorage.getItem(getCommentsKey())) || [];
}

function saveComments(comments) {
  localStorage.setItem(getCommentsKey(), JSON.stringify(comments));
}

function renderComments() {
  const comments = loadComments();

  if (comments.length === 0) {
    commentsList.innerHTML = `<p class="text-muted">No hay comentarios todavía. ¡Sé el primero en opinar!</p>`;
    return;
  }

  commentsList.innerHTML = comments.map(c => `
    <div class="border border-secondary rounded p-3 mb-2" style="background-color: rgba(0,0,0,0.5);">
      <strong class="text-info">${c.name}</strong> - <span class="text-warning">⭐ ${c.rating}/5</span>
      <div class="text-muted mb-2" style="font-size: 0.8em;">${c.date}</div>
      <p class="mb-0 text-white">${c.text}</p>
    </div>
  `).join("");
}

commentForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("commentName").value.trim();
  const text = document.getElementById("commentText").value.trim();
  const rating = document.getElementById("commentRating").value;

  const newComment = {
    name,
    text,
    rating,
    date: new Date().toLocaleString()
  };

  const comments = loadComments();
  comments.unshift(newComment); // Lo ponemos al principio de la lista
  saveComments(comments);

  commentForm.reset();
  renderComments();
});

// Arrancamos los motores
renderDetail();
renderComments();

