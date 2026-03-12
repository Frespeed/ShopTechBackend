const STORAGE_KEY = "smart_devices_db";
const devices = [
  {
    id: 1,
    name: "iPhone 15",
    brand: "Apple",
    type: "Celular",
    price: 4500000,
    releaseDate: "2023-09-15",
    description: "El nuevo iPhone con chip A16 y cámara avanzada.",
    image: "smart-devices/assets/img/iPhone15.jpg"
  },
  {
    id: 2,
    name: "Samsung Galaxy S23",
    brand: "Samsung",
    type: "Celular",
    price: 3800000,
    releaseDate: "2023-02-01",
    description: "Pantalla AMOLED y alto rendimiento.",
    image: "smart-devices/assets/img/GalaxyS23.png"
  },
  {
    id: 3,
    name: "Dell XPS 13",
    brand: "Dell",
    type: "Portátil",
    price: 5200000,
    releaseDate: "2022-11-10",
    description: "Portátil ligero y potente para profesionales.",
    image: "smart-devices/assets/img/DellXPS.jpg"
  }
];


function getDBDevices() {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) return devices;

  try {
    const parsed = JSON.parse(stored);
    // Si está vacío o no es array, vuelve a los datos base
    if (!Array.isArray(parsed) || parsed.length === 0) return devices;
    return parsed;
  } catch (e) {
    return devices;
  }
}

