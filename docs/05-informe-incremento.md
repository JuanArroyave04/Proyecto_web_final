# Informe del incremento aplicado

**Equipo:** Juan Esteban Rendon Arroyave y Jeronimo Roman  
**Grupo:** Mañana  
**Fecha:** 30/05/2026

## Incremento principal

El incremento principal consistio en transformar el proyecto en una entrega final profesional, agregando validaciones completas, mejor interfaz, funciones CRUD, exportacion de datos, documentacion y evidencias.

## Cambios realizados

| Area | Antes | Despues |
|---|---|---|
| Validacion de telefono | Aceptaba una longitud debil | Exige exactamente 10 digitos y comienzo por 3 |
| Duplicados | No habia bloqueo fuerte | Bloquea correo y telefono repetidos |
| Tabla | Solo listaba registros | Permite editar, eliminar, buscar, filtrar y exportar |
| Interfaz | Diseño basico | Diseño profesional, responsive y con mejor jerarquia visual |
| Evidencias | Carpetas vacias o pendientes | Evidencias generadas y organizadas |
| Documentacion | Archivos incompletos | README, bitacora, plan de mejora, guion y checklist completados |

## Archivos modificados

- `index.html`
- `src/css/styles.css`
- `src/js/validaciones.js`
- `src/js/visitantes.js`
- `src/js/utils.js`
- `db.json`
- `db.seed.json`
- `README_ENTREGA.md`
- Archivos en `docs/`
- Archivos en `evidencias/`

## Verificacion tecnica

Se ejecutaron:

```bash
npm run check
npm run build
```

El proyecto quedo con estructura completa y compilacion funcional.

## Resultado

El proyecto ahora puede demostrarse como una entrega incremental final: abre, valida datos, guarda registros, permite gestionarlos, muestra indicadores, exporta informacion, documenta decisiones y tiene plan de mejora continua.
