package config;

import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.SQLException;

public class Conexion {
    
    
    private static final String URL = "jdbc:mysql://localhost:3306/shoptech_db";
    private static final String USER = "root"; 
    private static final String PASSWORD = ""; 
    
    Connection con;

    
    public Connection conectar() {
        try {
            
            Class.forName("com.mysql.cj.jdbc.Driver");
            
            con = DriverManager.getConnection(URL, USER, PASSWORD);
            System.out.println("¡Éxito! Conectados a la Matrix (ShopTech DB).");
        } catch (ClassNotFoundException e) {
            System.err.println("Error catastrófico: No encontré el Driver de MySQL. ¿Seguro que lo instalaste? " + e.getMessage());
        } catch (SQLException e) {
            System.err.println("Error de Base de Datos: Credenciales incorrectas o MySQL está apagado. " + e.getMessage());
        }
        return con;
    }
}