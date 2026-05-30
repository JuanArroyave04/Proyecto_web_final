# Guion de exposicion tecnica - Semana 16

**Equipo:** Juan Esteban Rendon Arroyave y Jeronimo Roman  
**Grupo:** Mañana  
**Fecha:** 30/05/2026  
**Proyecto:** Feria Rural Digital Pro

## 1. Presentacion del proyecto

Buenos dias. Nuestro proyecto se llama **Feria Rural Digital Pro**. Es una aplicacion web creada para registrar visitantes de una feria rural, organizar sus intereses, consultar datos desde una API local y preparar una entrega final con evidencias tecnicas.

## 2. Problema o necesidad

El problema que atiende el proyecto es la falta de una herramienta sencilla para registrar visitantes, consultar datos, validar informacion y generar evidencia de funcionamiento en una actividad comunitaria o academica.

## 3. Publico objetivo

El proyecto esta pensado para estudiantes, docentes, organizadores de ferias escolares, proyectos rurales, emprendimientos comunitarios y personas que necesitan organizar registros de asistentes o visitantes.

## 4. Tecnologias utilizadas

- HTML para estructura.
- CSS y Bootstrap para diseño profesional y responsive.
- JavaScript para logica e interaccion.
- JSON Server para simular una base de datos local.
- SweetAlert2 para alertas y confirmaciones.
- Chart.js para graficos.
- jsPDF y html2canvas para generar informe final.

## 5. Demostracion funcional

Durante la demostracion se deben mostrar estas acciones:

1. Abrir el proyecto con `npm run start`.
2. Verificar la API en `http://localhost:3001/visitantes`.
3. Registrar un visitante con datos validos.
4. Probar validaciones con campos vacios o incorrectos.
5. Buscar y filtrar registros.
6. Editar y eliminar un registro.
7. Exportar datos en CSV o JSON.
8. Revisar el dashboard.
9. Mostrar checklist y plan de mejora.
10. Generar o mostrar el informe final.

## 6. Pruebas realizadas

Se ejecutaron pruebas de estructura, compilacion, formulario, persistencia, API local, responsive y evidencia visual. Las pruebas quedaron registradas en la carpeta `evidencias/`.

## 7. Decisiones tecnicas para argumentar

- Se uso JSON Server porque permite simular una base de datos local para practicar operaciones reales.
- Se separaron los archivos por responsabilidad para facilitar mantenimiento.
- Se aplicaron validaciones fuertes para proteger la integridad de los datos.
- Se agrego confirmacion antes de eliminar registros para evitar errores de usuario.

## 8. Mejoras futuras

En una siguiente version se podria agregar autenticacion, base de datos real, roles de usuario, reportes avanzados, pruebas automaticas y despliegue en un servidor.

## 9. Cierre

Este proyecto demuestra construccion, validacion, documentacion, evidencia y mejora continua. No solo se entrega una pagina funcional, sino un proceso tecnico completo.
