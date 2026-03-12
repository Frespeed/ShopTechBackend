package controlador;

import dao.UsuarioDAO;
import java.io.IOException;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.servlet.http.HttpSession; 

public class LoginServlet extends HttpServlet {

    UsuarioDAO dao = new UsuarioDAO();

    @Override
    protected void doPost(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {
        
        
        String correo = request.getParameter("correo");
        String pass = request.getParameter("pass");

        
        boolean esValido = dao.validarAcceso(correo, pass);

        
        if (esValido) {
            
            HttpSession sesion = request.getSession();
            sesion.setAttribute("adminLogueado", "true");
            
            response.getWriter().write("exito"); 
        } else {
            response.getWriter().write("error"); 
        }
    }
}