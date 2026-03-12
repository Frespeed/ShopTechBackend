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

    
    public List<Dispositivo> listar() {
        List<Dispositivo> lista = new ArrayList<>();
        String sql = "SELECT * FROM dispositivos ORDER BY id DESC"; 
        
        try {
            con = cn.conectar();
            ps = con.prepareStatement(sql);
            rs = ps.executeQuery(); 
            
            
            while (rs.next()) {
                Dispositivo d = new Dispositivo();
                d.setId(rs.getInt("id"));
                d.setNombre(rs.getString("nombre"));
                d.setMarca(rs.getString("marca"));
                d.setTipo(rs.getString("tipo"));
                d.setPrecio(rs.getInt("precio"));
                d.setFechaLanzamiento(rs.getString("fecha_lanzamiento"));
                d.setDescripcion(rs.getString("descripcion"));
                d.setImagen(rs.getString("imagen"));
                lista.add(d); 
            }
        } catch (Exception e) {
            System.err.println("Error al listar dispositivos: " + e.getMessage());
        }
        return lista;
    }

    
    public boolean agregar(Dispositivo d) {
        
        String sql = "INSERT INTO dispositivos (nombre, marca, tipo, precio, fecha_lanzamiento, descripcion, imagen) VALUES (?, ?, ?, ?, ?, ?, ?)";
        
        try {
            con = cn.conectar();
            ps = con.prepareStatement(sql);
            ps.setString(1, d.getNombre());
            ps.setString(2, d.getMarca());
            ps.setString(3, d.getTipo());
            ps.setInt(4, d.getPrecio());
            ps.setString(5, d.getFechaLanzamiento());
            ps.setString(6, d.getDescripcion());
            ps.setString(7, d.getImagen());
            
            ps.executeUpdate(); 
            return true;
        } catch (Exception e) {
            System.err.println("Error al agregar dispositivo: " + e.getMessage());
            return false;
        }
    }

    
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
}
