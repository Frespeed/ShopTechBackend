==========================================================
PROYECTO: BACK-END SHOPTECH (Arquitectura MVC)
==========================================================

1. DESCRIPCIÓN GENERAL
Este proyecto implementa el Back-end para la tienda de dispositivos tecnológicos ShopTech. Se ha desarrollado utilizando una arquitectura MVC (Modelo-Vista-Controlador),
separando la lógica de negocio, el acceso a datos y la presentación. Se incluyen operaciones CRUD completas y un sistema de autenticación básico para el módulo de
administración, sin utilizar frameworks externos para el mapeo JSON.

2. HERRAMIENTAS Y LENGUAJES
- Lógica Back-end: Java (Servlets, JDBC)
- Lógica Front-end: HTML5, CSS3, JavaScript (Fetch API Asíncrona)
- Base de Datos: MySQL 8.0
- Contenedor Web: Apache Tomcat 10.x
- IDE: Apache NetBeans

3. INSTRUCCIONES DE DESPLIEGUE

A. Base de Datos:
1. Inicie el servicio de MySQL.
2. Utilice su gestor (Workbench/phpMyAdmin) para importar el script "backup_shoptech.sql" adjunto. Esto estructurará la base de datos "shoptech_db" y sus datos semilla.
3. Credenciales de acceso Admin por defecto: admin@shoptech.com / admin123

B. Servidor y Aplicación:
1. Abra el proyecto "ShopTechBackend" en NetBeans.
2. En el archivo "config/Conexion.java", actualice la variable PASSWORD con la contraseña de su instancia local de MySQL. 
3. Asegúrese de tener el conector "MySQL JDBC Driver" en las librerías del proyecto.
4. Asigne Apache Tomcat como servidor del proyecto. (user:admin pass:admin)
5. Ejecute "Clean and Build" y luego "Run". Tomcat servirá los archivos Front-end alojados en la carpeta "Web Pages" y la API RESTful en "http://localhost:8080/ShopTechBackend/".