package controlador;

import dao.DispositivoDAO;
import modelo.Dispositivo;

import java.io.IOException;
import java.io.PrintWriter;
import java.util.List;

import jakarta.servlet.ServletException;
import jakarta.servlet.annotation.MultipartConfig;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.servlet.http.Part;

@MultipartConfig
public class DispositivosServlet extends HttpServlet {

    DispositivoDAO dao = new DispositivoDAO();

    // ============================
    // LISTAR DISPOSITIVOS
    // ============================
    @Override
    protected void doGet(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {

        response.setContentType("application/json;charset=UTF-8");

        PrintWriter out = response.getWriter();

        List<Dispositivo> lista = dao.listar();

        StringBuilder json = new StringBuilder("[");

        for (int i = 0; i < lista.size(); i++) {

            Dispositivo d = lista.get(i);

            json.append("{")
                    .append("\"id\":").append(d.getId()).append(",")
                    .append("\"nombre\":\"").append(d.getNombre()).append("\",")
                    .append("\"marca\":\"").append(d.getMarca()).append("\",")
                    .append("\"categoria\":\"").append(d.getCategoria()).append("\",")
                    .append("\"categoria_id\":").append(d.getCategoriaId()).append(",")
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

    // ============================
    // AGREGAR / ACTUALIZAR / ELIMINAR
    // ============================
    @Override
    protected void doPost(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {

        response.setContentType("text/plain;charset=UTF-8");

        String accion = request.getParameter("accion");

        if (accion == null) {
            response.getWriter().write("Accion no especificada");
            return;
        }

        // ============================
        // AGREGAR
        // ============================
        if ("agregar".equals(accion)) {

            Dispositivo d = new Dispositivo();

            d.setNombre(request.getParameter("nombre"));
            d.setMarca(request.getParameter("marca"));
            d.setCategoriaId(
                    Integer.parseInt(request.getParameter("categoria_id"))
            );
            d.setPrecio(Integer.parseInt(request.getParameter("precio")));
            d.setFechaLanzamiento(request.getParameter("fechaLanzamiento"));
            d.setDescripcion(request.getParameter("descripcion"));

            // manejar imagen
            Part filePart = request.getPart("imagen");
            String fileName = filePart.getSubmittedFileName();

            if (fileName != null && !fileName.isEmpty()) {

                String ruta = getServletContext().getRealPath("/smart-devices/assets/img/") + "/" + fileName;

                filePart.write(ruta);

                d.setImagen("smart-devices/assets/img/" + fileName);

            } else {

                d.setImagen("smart-devices/assets/img/default.png");

            }

            boolean ok = dao.agregar(d);

            if (ok) {
                response.getWriter().write("Dispositivo guardado correctamente");
            } else {
                response.getWriter().write("Error al guardar el dispositivo");
            }

        } // ============================
        // ACTUALIZAR
        // ============================
        else if ("actualizar".equals(accion)) {

            Dispositivo d = new Dispositivo();

            d.setId(Integer.parseInt(request.getParameter("id")));
            d.setNombre(request.getParameter("nombre"));
            d.setMarca(request.getParameter("marca"));
            d.setCategoriaId(
                    Integer.parseInt(request.getParameter("categoria_id"))
            );
            d.setPrecio(Integer.parseInt(request.getParameter("precio")));
            d.setFechaLanzamiento(request.getParameter("fechaLanzamiento"));
            d.setDescripcion(request.getParameter("descripcion"));

            Part filePart = request.getPart("imagen");
            String fileName = filePart.getSubmittedFileName();

            if (fileName != null && !fileName.isEmpty()) {

                String ruta = getServletContext().getRealPath("/smart-devices/assets/img/") + fileName;

                filePart.write(ruta);

                d.setImagen("smart-devices/assets/img/" + fileName);
            }

            dao.actualizar(d);

            response.getWriter().write("Dispositivo actualizado correctamente");
        } // ============================
        // ELIMINAR
        // ============================
        else if ("eliminar".equals(accion)) {

            int id = Integer.parseInt(request.getParameter("id"));

            dao.eliminar(id);

            response.getWriter().write("Dispositivo eliminado correctamente");
        } else {

            response.getWriter().write("Accion no valida");
        }
    }
}
