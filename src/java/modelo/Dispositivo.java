package modelo;

public class Dispositivo {

    private int id;
    private String nombre;
    private String marca;
    private int categoriaId;
    private String categoria;
    private int precio;
    private String fechaLanzamiento;
    private String descripcion;
    private String imagen;

    public Dispositivo() {
    }

    public Dispositivo(int id, String nombre, String marca, int categoriaId, int precio,
                       String fechaLanzamiento, String descripcion, String imagen) {
        this.id = id;
        this.nombre = nombre;
        this.marca = marca;
        this.categoriaId = categoriaId;
        this.precio = precio;
        this.fechaLanzamiento = fechaLanzamiento;
        this.descripcion = descripcion;
        this.imagen = imagen;
    }

    // GETTERS

    public int getId() {
        return id;
    }

    public String getNombre() {
        return nombre;
    }

    public String getMarca() {
        return marca;
    }

    public int getCategoriaId() {
        return categoriaId;
    }

    public String getCategoria() {
        return categoria;
    }

    public int getPrecio() {
        return precio;
    }

    public String getFechaLanzamiento() {
        return fechaLanzamiento;
    }

    public String getDescripcion() {
        return descripcion;
    }

    public String getImagen() {
        return imagen;
    }

    // SETTERS

    public void setId(int id) {
        this.id = id;
    }

    public void setNombre(String nombre) {
        this.nombre = nombre;
    }

    public void setMarca(String marca) {
        this.marca = marca;
    }

    public void setCategoriaId(int categoriaId) {
        this.categoriaId = categoriaId;
    }

    public void setCategoria(String categoria) {
        this.categoria = categoria;
    }

    public void setPrecio(int precio) {
        this.precio = precio;
    }

    public void setFechaLanzamiento(String fechaLanzamiento) {
        this.fechaLanzamiento = fechaLanzamiento;
    }

    public void setDescripcion(String descripcion) {
        this.descripcion = descripcion;
    }

    public void setImagen(String imagen) {
        this.imagen = imagen;
    }
}