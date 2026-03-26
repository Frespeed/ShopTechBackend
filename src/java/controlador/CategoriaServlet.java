package controlador;

import dao.CategoriaDAO;
import modelo.Categoria;

import java.io.IOException;
import java.io.PrintWriter;
import java.util.List;

import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@WebServlet("/CategoriaServlet")
public class CategoriaServlet extends HttpServlet {

    CategoriaDAO dao = new CategoriaDAO();

    // =========================================
    // OBTENER CATEGORIAS (PARA DROPDOWN Y LISTA)
    // =========================================
    @Override
    protected void doGet(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {

        response.setContentType("application/json;charset=UTF-8");

        PrintWriter out = response.getWriter();

        List<Categoria> lista = dao.listar();

        StringBuilder json = new StringBuilder("[");
        
        for (int i = 0; i < lista.size(); i++) {

            Categoria c = lista.get(i);

            json.append("{")
                .append("\"id\":").append(c.getId()).append(",")
                .append("\"nombre\":\"").append(c.getNombre()).append("\"")
                .append("}");

            if (i < lista.size() - 1) {
                json.append(",");
            }
        }

        json.append("]");

        out.print(json.toString());
    }


    // =========================================
    // AGREGAR O ELIMINAR CATEGORIA
    // =========================================
    @Override
    protected void doPost(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {

        response.setContentType("text/plain;charset=UTF-8");

        String accion = request.getParameter("accion");

        if (accion == null || accion.isEmpty()) {
            response.getWriter().write("Accion no especificada");
            return;
        }

        switch (accion) {

            case "agregar":

                Categoria c = new Categoria();
                c.setNombre(request.getParameter("nombre"));
                
                

                dao.agregar(c);

                response.getWriter().write("Categoria guardada correctamente");
                break;


            case "eliminar":

                int id = Integer.parseInt(request.getParameter("id"));

                dao.eliminar(id);

                response.getWriter().write("Categoria eliminada correctamente");
                break;


            default:

                response.getWriter().write("Accion no valida");
                break;
        }
    }
}