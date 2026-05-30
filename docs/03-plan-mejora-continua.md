# Plan de mejora continua

**Equipo:** Juan Esteban Rendon Arroyave y Jeronimo Roman  
**Grupo:** Mañana  
**Fecha:** 30/05/2026

| Mejora futura | Prioridad | Por que es importante | Como podria implementarse |
|---|---|---|---|
| Autenticacion de usuarios | Alta | Protege los registros y evita accesos no autorizados | Integrar Firebase Auth o un backend con JWT |
| Base de datos real | Alta | JSON Server es util para practica, pero no para produccion | Migrar a SQLite, PostgreSQL, Firebase o Supabase |
| Roles de usuario | Alta | Permite diferenciar permisos entre estudiante, docente y administrador | Crear perfiles y reglas de acceso |
| Reportes avanzados en PDF | Media | Facilita entregar resultados filtrados y graficos | Mejorar jsPDF con tablas y resumen estadistico |
| Pruebas automatizadas | Media | Ayuda a detectar errores antes de entregar nuevas versiones | Usar Vitest, Playwright o pruebas unitarias |
| Accesibilidad avanzada | Media | Permite que mas personas usen el sistema | Auditar contraste, ARIA, navegacion con teclado y lectura de pantalla |
| Despliegue en servidor | Baja | Permite compartir el proyecto sin depender del computador local | Publicar frontend y backend en servicios web |

## Priorizacion

Primero se deberia implementar autenticacion y base de datos real, porque esas mejoras impactan seguridad e integridad de datos. Luego se podrian agregar reportes avanzados y pruebas automaticas para fortalecer la calidad del sistema.
