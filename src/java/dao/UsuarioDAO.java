package dao;

import config.Conexion; 
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;

public class UsuarioDAO {
    
    Conexion cn = new Conexion();
    Connection con;
    PreparedStatement ps;
    ResultSet rs;

    
    public boolean validarAcceso(String correo, String pass) {
        boolean accesoConcedido = false;
        
        
        String sql = "SELECT * FROM usuarios WHERE correo = ? AND pass = ?";
        
        try {
            con = cn.conectar();
            ps = con.prepareStatement(sql);
            ps.setString(1, correo);
            ps.setString(2, pass);
            
            rs = ps.executeQuery(); 
            
            
            if (rs.next()) {
                accesoConcedido = true; 
            }
        } catch (Exception e) {
            System.err.println("Alerta roja en el Login: " + e.getMessage());
        }
        
        return accesoConcedido;
    }
}