package dao;

import config.Conexion;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.util.ArrayList;
import java.util.List;
import modelo.Dispositivo;

public class DispositivoDAO {

    Conexion cn = new Conexion();
    Connection con;
    PreparedStatement ps;
    ResultSet rs;

    // LISTAR DISPOSITIVOS
    public List<Dispositivo> listar() {

        List<Dispositivo> lista = new ArrayList<>();

        String sql = "SELECT d.*, c.nombre AS categoria "
                + "FROM dispositivos d "
                + "left JOIN categoria c ON d.categoria_id = c.id "
                + "ORDER BY d.id DESC";

        try {

            con = cn.conectar();
            ps = con.prepareStatement(sql);
            rs = ps.executeQuery();

            while (rs.next()) {

                Dispositivo d = new Dispositivo();

                d.setId(rs.getInt("id"));
                d.setNombre(rs.getString("nombre"));
                d.setMarca(rs.getString("marca"));
                d.setPrecio(rs.getInt("precio"));
                d.setFechaLanzamiento(rs.getString("fecha_lanzamiento"));
                d.setDescripcion(rs.getString("descripcion"));
                d.setImagen(rs.getString("imagen"));

                d.setCategoriaId(rs.getInt("categoria_id"));
                d.setCategoria(rs.getString("categoria"));

                lista.add(d);
            }

        } catch (Exception e) {

            System.err.println("Error al listar dispositivos: " + e.getMessage());
        }

        return lista;
    }

    // AGREGAR DISPOSITIVO
    public boolean agregar(Dispositivo d) {

        String sql = "INSERT INTO dispositivos "
                + "(nombre, marca, precio, fecha_lanzamiento, descripcion, imagen, categoria_id) "
                + "VALUES (?, ?, ?, ?, ?, ?, ?)";
        
         System.out.println("----- DATOS A INSERTAR -----");
        System.out.println("Nombre: " + d.getNombre());
        System.out.println("Marca: " + d.getMarca());
        System.out.println("Precio: " + d.getPrecio());
        System.out.println("Fecha: " + d.getFechaLanzamiento());
        System.out.println("Descripcion: " + d.getDescripcion());
        System.out.println("Imagen: " + d.getImagen());
        System.out.println("Categoria ID: " + d.getCategoriaId());
        

        try {

            con = cn.conectar();
            ps = con.prepareStatement(sql);

            ps.setString(1, d.getNombre());
            ps.setString(2, d.getMarca());
            ps.setInt(3, d.getPrecio());
            ps.setString(4, d.getFechaLanzamiento());
            ps.setString(5, d.getDescripcion());
            ps.setString(6, d.getImagen());
            ps.setInt(7, d.getCategoriaId());

            ps.executeUpdate();

            return true;

        } catch (Exception e) {

            System.err.println("Error al agregar dispositivo: " + e.getMessage());
            return false;
        }
    }

    // ELIMINAR
    public boolean eliminar(int id) {

        String sql = "DELETE FROM dispositivos WHERE id = ?";

        try {

            con = cn.conectar();
            ps = con.prepareStatement(sql);
            ps.setInt(1, id);

            ps.executeUpdate();

            return true;

        } catch (Exception e) {

            System.err.println("Error al eliminar dispositivo: " + e.getMessage());
            return false;
        }
    }

    // ACTUALIZAR
    public boolean actualizar(Dispositivo d) {

        String sql = "UPDATE dispositivos SET "
                + "nombre=?, marca=?, precio=?, fecha_lanzamiento=?, descripcion=?, imagen=?, categoria_id=? "
                + "WHERE id=?";

        try {

            con = cn.conectar();
            ps = con.prepareStatement(sql);

            ps.setString(1, d.getNombre());
            ps.setString(2, d.getMarca());
            ps.setInt(3, d.getPrecio());
            ps.setString(4, d.getFechaLanzamiento());
            ps.setString(5, d.getDescripcion());
            ps.setString(6, d.getImagen());
            ps.setInt(7, d.getCategoriaId());
            ps.setInt(8, d.getId());

            ps.executeUpdate();

            return true;

        } catch (Exception e) {

            System.err.println("Error al actualizar dispositivo: " + e.getMessage());
            return false;
        }
    }
}