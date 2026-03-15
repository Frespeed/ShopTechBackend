-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Servidor: 127.0.0.1:3307
-- Tiempo de generación: 15-03-2026 a las 05:09:01
-- Versión del servidor: 10.4.32-MariaDB
-- Versión de PHP: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de datos: `shoptech_db`
--

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `categoria`
--

CREATE TABLE `categoria` (
  `id` int(11) NOT NULL,
  `nombre` varchar(100) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=latin1 COLLATE=latin1_swedish_ci;

--
-- Volcado de datos para la tabla `categoria`
--

INSERT INTO `categoria` (`id`, `nombre`) VALUES
(1, 'Smartphones'),
(2, 'Laptops'),
(3, 'Tablets'),
(4, 'Smartwatch'),
(5, 'Accesorios');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `dispositivos`
--

CREATE TABLE `dispositivos` (
  `id` int(11) NOT NULL,
  `nombre` varchar(100) NOT NULL,
  `marca` varchar(50) NOT NULL,
  `tipo` varchar(50) NOT NULL,
  `precio` int(11) NOT NULL,
  `fecha_lanzamiento` date NOT NULL,
  `descripcion` text NOT NULL,
  `imagen` varchar(255) NOT NULL,
  `categoria_id` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `dispositivos`
--

INSERT INTO `dispositivos` (`id`, `nombre`, `marca`, `tipo`, `precio`, `fecha_lanzamiento`, `descripcion`, `imagen`, `categoria_id`) VALUES
(1, 'iPhone 15', 'Apple', 'Celular', 4500000, '2023-09-15', 'El nuevo iPhone con chip A16 y cámara avanzada.', 'smart-devices/assets/img/iPhone15.jpg', 1),
(2, 'Samsung Galaxy S23', 'Samsung', 'Celular', 3800000, '2023-02-01', 'Pantalla AMOLED y alto rendimiento.', 'smart-devices/assets/img/GalaxyS23.png', 1),
(3, 'Dell XPS 13', 'Dell', 'Portátil', 5200000, '2022-11-10', 'Portátil ligero y potente para profesionales.', 'smart-devices/assets/img/DellXPS.jpg', 2),
(5, 'TV 85', 'SONY', 'Otros', 19000000, '2025-10-22', 'Nuestra televisión OLED estilizada y elegante está diseñada con Harmonic Presence para combinar armoniosamente con tu sala de estar, la pieza central perfecta en cualquier habitación. La belleza estética se combina perfectamente con brillantes imágenes OLED de tonos negros puros y un sonido de cine desde la pantalla para ofrecer una opción de entretenimiento inolvidable.', 'smart-devices/assets/img/tv.jpg', 5),
(6, 'Tablet M10', 'Lenovo', 'Tablet', 1600000, '2025-08-06', 'La Lenovo Tab M10 es una tablet familiar de 10.1 a 10.6 pulgadas con sistema operativo Android, ideal para entretenimiento multimedia, navegación y tareas escolares. Cuenta con pantallas Full HD o 2K, procesadores eficientes (Snapdragon o MediaTek), altavoces Dolby Atmos y un diseño ligero con modos infantiles incluidos.', 'smart-devices/assets/img/M10.png', 3),
(7, 'Dron S159', 'ZAi', 'Otros', 750000, '2025-09-10', 'Dron GPS Plegable sin Escobillas para Principiantes, con Evitación de Obstáculos, Pantalla Táctil LED Grande, Control Remoto', 'smart-devices/assets/img/dron.jpg', 5),
(8, 'FORERUNNER 245', 'Garmin', 'Smartwatch', 3400000, '2022-06-15', 'El nuevo Garmin Forerunner 245 es un reloj inteligente con GPS optimizado para correr, destacando por ser ligero, preciso y con una autonomía de hasta 24 horas en modo GPS. Ofrece métricas avanzadas de entrenamiento, seguimiento de salud y una versión Music con almacenamiento de canciones.', 'smart-devices/assets/img/garmin.jpg', 4);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `usuarios`
--

CREATE TABLE `usuarios` (
  `id` int(11) NOT NULL,
  `correo` varchar(100) NOT NULL,
  `pass` varchar(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `usuarios`
--

INSERT INTO `usuarios` (`id`, `correo`, `pass`) VALUES
(1, 'admin@shoptech.com', 'admin123');

--
-- Índices para tablas volcadas
--

--
-- Indices de la tabla `categoria`
--
ALTER TABLE `categoria`
  ADD PRIMARY KEY (`id`);

--
-- Indices de la tabla `dispositivos`
--
ALTER TABLE `dispositivos`
  ADD PRIMARY KEY (`id`);

--
-- Indices de la tabla `usuarios`
--
ALTER TABLE `usuarios`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `correo` (`correo`);

--
-- AUTO_INCREMENT de las tablas volcadas
--

--
-- AUTO_INCREMENT de la tabla `categoria`
--
ALTER TABLE `categoria`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=9;

--
-- AUTO_INCREMENT de la tabla `dispositivos`
--
ALTER TABLE `dispositivos`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=9;

--
-- AUTO_INCREMENT de la tabla `usuarios`
--
ALTER TABLE `usuarios`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
