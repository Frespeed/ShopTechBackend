package controlador;

import dao.DispositivoDAO;
import modelo.Dispositivo;
import java.io.IOException;
import java.io.PrintWriter;
import java.util.List;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

public class DispositivosServlet extends HttpServlet {

    DispositivoDAO dao = new DispositivoDAO();

    
    @Override
    protected void doGet(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {
        
         
        response.setContentType("application/json;charset=UTF-8");
        
        try (PrintWriter out = response.getWriter()) {
            List<Dispositivo> lista = dao.listar();
            
            
            StringBuilder json = new StringBuilder("[");
            for (int i = 0; i < lista.size(); i++) {
                Dispositivo d = lista.get(i);
                json.append("{")
                    .append("\"id\":").append(d.getId()).append(",")
                    .append("\"nombre\":\"").append(d.getNombre()).append("\",")
                    .append("\"marca\":\"").append(d.getMarca()).append("\",")
                    .append("\"tipo\":\"").append(d.getTipo()).append("\",")
                    .append("\"precio\":").append(d.getPrecio()).append(",")
                    .append("\"fechaLanzamiento\":\"").append(d.getFechaLanzamiento()).append("\",")
                    .append("\"descripcion\":\"").append(d.getDescripcion()).append("\",")
                    .append("\"imagen\":\"").append(d.getImagen()).append("\"")
                    .append("}");
                
                if (i < lista.size() - 1) {
                    json.append(",");
                }
            }
            json.append("]");
            
            
            out.print(json.toString());
        }
    }

    
    @Override
    protected void doPost(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {
        
        
        String accion = request.getParameter("accion");

        if ("agregar".equals(accion)) {
            
            Dispositivo d = new Dispositivo();
            d.setNombre(request.getParameter("nombre"));
            d.setMarca(request.getParameter("marca"));
            d.setTipo(request.getParameter("tipo"));
            d.setPrecio(Integer.parseInt(request.getParameter("precio")));
            d.setFechaLanzamiento(request.getParameter("fechaLanzamiento"));
            d.setDescripcion(request.getParameter("descripcion"));
            d.setImagen(request.getParameter("imagen"));
            
            dao.agregar(d);
            
            
            response.getWriter().write("Dispositivo guardado en MySQL con exito");
            
        } else if ("eliminar".equals(accion)) {
            int id = Integer.parseInt(request.getParameter("id"));
            dao.eliminar(id);
            response.getWriter().write("Dispositivo eliminado");
        }
    }
}