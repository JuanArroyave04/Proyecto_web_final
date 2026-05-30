# Bitacora de validacion y correccion

**Equipo:** Juan Esteban Rendon Arroyave y Jeronimo Roman  
**Grupo:** Mañana  
**Fecha:** 30/05/2026

| Fecha | Prueba realizada | Resultado esperado | Resultado obtenido | Correccion aplicada | Evidencia |
|---|---|---|---|---|---|
| 30/05/2026 | Ejecutar `npm run check` | Estructura completa | Estructura minima verificada | Se completaron documentos y carpetas | `evidencias/consola/npm-run-check.txt` |
| 30/05/2026 | Ejecutar `npm run build` | Compilacion correcta | Build generado correctamente | Se agrego script `build` a `package.json` | `evidencias/consola/npm-run-build.txt` |
| 30/05/2026 | Enviar formulario vacio | Debe mostrar errores | Se muestran mensajes especificos | Se reforzaron validaciones en `validaciones.js` | `evidencias/pruebas/03-validaciones-formulario.png` |
| 30/05/2026 | Ingresar telefono incorrecto | Debe rechazarlo | Se rechazo por no cumplir 10 digitos | Regex `^3\d{9}$` | `src/js/validaciones.js` |
| 30/05/2026 | Registrar correo repetido | Debe bloquear duplicado | Se consulta API y se impide guardar | Control en `visitantes.js` | `src/js/visitantes.js` |
| 30/05/2026 | Probar vista movil | Debe adaptarse | Diseño responsive validado | CSS mejorado | `evidencias/responsive/06-vista-movil.png` |

## Aprendizaje tecnico

La validacion debe realizarse antes de guardar datos, pero tambien debe estar acompañada de mensajes claros y evidencia. Una correccion se considera completa cuando se modifica el archivo, se vuelve a probar y se deja registro del resultado.
