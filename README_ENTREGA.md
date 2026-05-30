# README de entrega del estudiante

## 1. Datos generales

- **Nombre del estudiante o equipo:** Juan Esteban Rendon Arroyave y Jeronimo Roman
- **Curso / grupo:** Mañana
- **Fecha:** 30/05/2026
- **Nombre del proyecto:** Feria Rural Digital Pro - Entrega incremental final Semana 16

## 2. Descripcion del proyecto

Feria Rural Digital Pro es una aplicacion web final para registrar visitantes de una feria rural, consultar registros desde JSON Server, visualizar indicadores, documentar decisiones tecnicas, registrar mejoras futuras y preparar una exposicion tecnica del proyecto. El sistema integra formulario validado, tabla de registros, busqueda, filtro por interes, edicion, eliminacion, exportacion en JSON/CSV, dashboard con grafico, checklist interactivo, plan de mejora continua y generador de informe final.

## 3. Problema o necesidad que resuelve

El proyecto responde a la necesidad de organizar informacion de visitantes, intereses y evidencias de una feria o actividad comunitaria. Tambien resuelve una necesidad academica: demostrar que un proyecto web no solo debe funcionar, sino estar documentado, validado, probado y preparado para ser explicado tecnicamente.

## 4. Tecnologias utilizadas

- [x] **HTML:** estructura semantica de la aplicacion.
- [x] **CSS:** estilos personalizados, diseño responsive, tarjetas, hero, tabla y estados visuales.
- [x] **JavaScript:** logica de formularios, validaciones, CRUD, filtros, exportacion y actualizacion dinamica.
- [x] **Vite:** servidor de desarrollo y empaquetado del frontend.
- [x] **JSON Server:** base de datos local simulada mediante `db.json`.
- [x] **Bootstrap:** componentes visuales y sistema responsive.
- [x] **Bootstrap Icons:** iconografia clara para acciones y secciones.
- [x] **SweetAlert2:** alertas de exito, error y confirmacion.
- [x] **Chart.js:** grafico del dashboard.
- [x] **jsPDF/html2canvas:** generacion de informe final en PDF desde el navegador.

## 5. Instrucciones de instalacion

```bash
npm install
```

## 6. Instrucciones de ejecucion

```bash
npm run start
```

Rutas principales:

```text
Sitio web: http://localhost:5173
API local: http://localhost:3001
Visitantes: http://localhost:3001/visitantes
```

Comandos de verificacion:

```bash
npm run check
npm run build
```

## 7. Funcionalidades principales

1. Registro de visitantes con validacion profesional.
2. Consulta de registros desde JSON Server.
3. Busqueda y filtro por interes principal.
4. Edicion y eliminacion con confirmacion.
5. Exportacion de datos en CSV y JSON.
6. Dashboard con indicadores y grafico.
7. Checklist interactivo de entrega.
8. Registro de decisiones tecnicas.
9. Plan de mejora continua.
10. Modo exposicion e informe final PDF.

## 8. Incremento aplicado

El incremento aplicado fue la transformacion del proyecto base en una entrega final profesional. Se reforzaron validaciones, se agrego control de duplicados por correo y telefono, se incorporo edicion de registros, busqueda, filtros, exportacion CSV/JSON, mejora visual completa, evidencia organizada y documentacion final para exposicion.

## 9. Pruebas realizadas

| Prueba | Resultado esperado | Evidencia |
|---|---|---|
| Ejecutar `npm run check` | La estructura minima debe estar completa | `evidencias/consola/npm-run-check.txt` |
| Ejecutar `npm run build` | El frontend debe compilar sin errores | `evidencias/consola/npm-run-build.txt` |
| Enviar formulario vacio | El sistema debe mostrar errores claros | `evidencias/pruebas/03-validaciones-formulario.png` |
| Registrar visitante valido | El sistema debe guardar en JSON Server y mostrar en tabla | `evidencias/pruebas/04-registros-tabla.png` |
| Consultar API local | JSON Server debe responder con visitantes | `evidencias/json-server/02-json-server-visitantes.png` |
| Revisar vista movil | El diseño debe adaptarse a pantalla pequeña | `evidencias/responsive/06-vista-movil.png` |

## 10. Errores encontrados y correcciones

| Error | Archivo o modulo | Correccion aplicada | Evidencia |
|---|---|---|---|
| Telefono aceptaba longitud debil | `src/js/validaciones.js` | Se exigieron exactamente 10 digitos y comienzo por 3 | `evidencias/pruebas/03-validaciones-formulario.png` |
| No habia control completo de duplicados | `src/js/visitantes.js` | Se consulta la API antes de guardar y se bloquea correo o telefono repetido | `docs/bitacora-validacion-correccion.md` |
| Tabla no tenia edicion ni exportacion | `index.html`, `src/js/visitantes.js` | Se agregaron botones de editar, exportar CSV y exportar JSON | `evidencias/pruebas/04-registros-tabla.png` |
| Interfaz visual basica | `src/css/styles.css` | Se rediseño hero, tarjetas, botones, tabla y responsive | `evidencias/proyecto-funcionando/01-proyecto-funcionando.png` |

## 11. Decisiones tecnicas importantes

| Decision | Justificacion | Beneficio |
|---|---|---|
| Usar JSON Server | Permite simular una base de datos local sin construir backend completo | Practica operaciones reales de consulta, guardado, edicion y eliminacion |
| Separar archivos HTML, CSS y JS | Mantiene estructura clara y responsabilidades separadas | Facilita mantenimiento, revision y exposicion tecnica |
| Aplicar validaciones antes de guardar | Protege la integridad de datos | Evita registros incompletos, duplicados o incorrectos |
| Usar SweetAlert2 | Mejora mensajes y confirmaciones | Reduce errores del usuario y mejora UX |

## 12. Mejora continua

| Mejora | Prioridad | Como se implementaria |
|---|---|---|
| Autenticacion de usuarios | Alta | Implementar login con Firebase o backend propio |
| Base de datos real | Alta | Migrar JSON Server a PostgreSQL, SQLite, Firebase o Supabase |
| Reportes avanzados | Media | Crear exportacion PDF completa con filtros y graficos |
| Pruebas automatizadas | Media | Agregar pruebas unitarias y de interfaz |

## 13. Evidencias incluidas

- [x] Proyecto funcionando
- [x] Consola/verificacion tecnica
- [x] JSON Server activo
- [x] Formulario probado
- [x] Vista responsive
- [x] Incremento final
- [x] Informe final PDF
- [x] Exposicion preparada

## 14. Reflexion final

Al preparar esta entrega final aprendi que un proyecto web profesional no termina cuando abre en el navegador. Tambien debe validar datos, guardar informacion correctamente, mostrar evidencias, estar documentado y poder explicarse con argumentos tecnicos. La mejora mas importante fue reforzar la integridad de datos, porque un formulario sin validacion puede guardar informacion incompleta o repetida. Tambien comprendi que documentar decisiones, pruebas y mejoras permite que otra persona revise el proyecto sin depender de explicaciones improvisadas. Esta experiencia se puede aplicar a otros proyectos porque todo sistema necesita orden, pruebas, trazabilidad y mejora continua.
