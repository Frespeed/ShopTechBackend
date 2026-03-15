/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package dao;

import config.Conexion;
import modelo.Categoria;

import java.sql.*;
import java.util.ArrayList;
import java.util.List;



public class CategoriaDAO {

    Conexion cn = new Conexion();
    Connection con;
    PreparedStatement ps;
    ResultSet rs;

    public List<Categoria> listar() {

        List<Categoria> lista = new ArrayList<>();

        String sql = "SELECT * FROM categoria";

        try {

            con = cn.conectar();
            ps = con.prepareStatement(sql);
            rs = ps.executeQuery();

            while (rs.next()) {

                Categoria c = new Categoria();

                c.setId(rs.getInt("id"));
                c.setNombre(rs.getString("nombre"));

                lista.add(c);
            }

        } catch (Exception e) {
            e.printStackTrace();
        }

        return lista;
    }

    public void agregar(Categoria c) {

        String sql = "INSERT INTO categoria(nombre) VALUES(?)";

        try {

            con = cn.conectar();
            ps = con.prepareStatement(sql);

            ps.setString(1, c.getNombre());

            ps.executeUpdate();

        } catch (Exception e) {
            e.printStackTrace();
        }
    }

    public void eliminar(int id) {

        String sql = "DELETE FROM categoria WHERE id=?";

        try {

            con = cn.conectar();
            ps = con.prepareStatement(sql);

            ps.setInt(1, id);

            ps.executeUpdate();

        } catch (Exception e) {
            e.printStackTrace();
        }
    }
}
