# Semana 16 - Entrega incremental final PRO

## Feria Rural Digital Pro: exposicion tecnica, argumentacion de decisiones y mejora continua

Bienvenido a la actividad final de la Semana 16. Este proyecto fue creado para que prepares una version final incrementada de una aplicacion web, la pruebes, la mejores, la documentes y la dejes lista para exponer.

La idea no es que solamente abras una pagina en el navegador. La meta es que puedas demostrar que entiendes tu proyecto: como funciona, que tecnologias usa, que pruebas realizaste, que decisiones tecnicas tomaste y que mejoras propones para una siguiente version.

---

## 1. Que vas a lograr en esta actividad

Al finalizar, deberas entregar un proyecto que incluya:

1. Una aplicacion web funcional.
2. Una base de datos local simulada con JSON Server.
3. Formularios con validaciones.
4. Tabla de registros guardados.
5. Dashboard con grafico.
6. Modulo de entrega final.
7. Checklist interactivo de requisitos.
8. Registro de decisiones tecnicas.
9. Plan de mejora continua.
10. Modo exposicion.
11. Evidencias organizadas.
12. Documentacion completa.

Esta actividad simula una entrega profesional: no basta con decir que el proyecto funciona; debes probarlo, documentarlo y explicarlo.

---

## 2. Que significa una entrega incremental

Una entrega incremental significa que tomas un proyecto base y agregas una mejora funcional que demuestre avance. No se considera incremento cambiar solamente colores o textos. Un incremento debe aportar valor.

En este ZIP, el incremento principal es el **modulo de entrega final**, compuesto por:

- Estado final del proyecto.
- Checklist interactivo.
- Registro de decisiones tecnicas.
- Plan de mejora continua.
- Generacion de informe final PDF.
- Modo exposicion.

Tu trabajo consiste en ejecutar el proyecto, validarlo, completar informacion, corregir retos marcados y preparar evidencias.

---

## 3. Tecnologias usadas

Este proyecto usa las siguientes herramientas:

| Tecnologia | Para que sirve |
|---|---|
| HTML | Estructura de la pagina web |
| CSS | Estilos personalizados |
| JavaScript | Logica, eventos, validaciones e integracion con la API |
| Vite | Servidor de desarrollo moderno para ejecutar la web |
| JSON Server | Base de datos local simulada |
| Bootstrap | Diseno responsive y componentes visuales |
| Bootstrap Icons | Iconos para mejorar la comunicacion visual |
| SweetAlert2 | Alertas profesionales de exito, error y confirmacion |
| Chart.js | Graficos del dashboard |
| jsPDF | Generacion de informe final en PDF |
| html2canvas | Captura visual de una seccion para exportarla al PDF |

---

## 4. Antes de empezar

Necesitas tener instalado:

1. Visual Studio Code.
2. Node.js.
3. Un navegador moderno como Chrome, Edge o Firefox.

Para verificar si tienes Node.js, abre una terminal y escribe:

```bash
node -v
```

Luego verifica npm:

```bash
npm -v
```

Si ambos comandos muestran una version, puedes continuar.

---

## 5. Como instalar las librerias

Abre la carpeta del proyecto en VS Code. Luego abre una terminal dentro del proyecto y ejecuta:

```bash
npm install
```

Este comando descarga las librerias necesarias. No debes crear la carpeta `node_modules` manualmente. Tampoco debes subir `node_modules` a Moodle ni a GitHub.

---

## 6. Como ejecutar la web

Despues de instalar, ejecuta:

```bash
npm run start
```

Este comando inicia dos servicios al mismo tiempo:

1. Vite para la pagina web.
2. JSON Server para la base de datos local.

Normalmente veras rutas similares a estas:

```text
http://localhost:5173
http://localhost:3001
```

Debes abrir en el navegador:

```text
http://localhost:5173
```

Y verificar la base de datos en:

```text
http://localhost:3001/visitantes
```

---

## 7. Como debe funcionar la web

La aplicacion debe permitir:

1. Registrar visitantes de la feria.
2. Validar que los campos no esten incompletos.
3. Guardar registros en `db.json` usando JSON Server.
4. Mostrar los visitantes en una tabla.
5. Eliminar visitantes con confirmacion.
6. Mostrar un dashboard con datos del proyecto.
7. Guardar el estado final de la entrega.
8. Marcar requisitos en el checklist interactivo.
9. Registrar decisiones tecnicas.
10. Registrar mejoras futuras.
11. Consultar preguntas de defensa.
12. Generar un informe final en PDF.

---

## 8. Retos que debes revisar en el codigo

Retos revisados y resueltos en esta entrega:

1. Mejorar la validacion del telefono para exigir exactamente 10 digitos.
2. Mejorar el mensaje de confirmacion al eliminar registros.
3. Documentar por que una confirmacion evita errores de usuario.
4. Registrar al menos tres decisiones tecnicas.
5. Completar el checklist interactivo con evidencias.
6. Generar el informe final PDF y guardar captura.
7. Completar los documentos en la carpeta `docs`.

---

## 9. Como probar el proyecto

Debes realizar pruebas y tomar evidencias. Usa esta ruta:

### Prueba 1: Proyecto ejecutando

- Ejecuta `npm run start`.
- Abre `http://localhost:5173`.
- Toma captura del sitio funcionando.
- Guarda en `evidencias/proyecto-funcionando/`.

### Prueba 2: JSON Server activo

- Abre `http://localhost:3001/visitantes`.
- Verifica que aparezcan datos en formato JSON.
- Toma captura.
- Guarda en `evidencias/json-server/`.

### Prueba 3: Validacion del formulario

- Intenta enviar el formulario vacio.
- Verifica que muestre errores.
- Completa datos validos.
- Guarda un visitante.
- Toma captura.
- Guarda en `evidencias/pruebas/`.

### Prueba 4: Consola sin errores criticos

- Abre herramientas de desarrollador del navegador.
- Revisa la pestana Console.
- Verifica que no existan errores criticos.
- Toma captura.
- Guarda en `evidencias/consola/`.

### Prueba 5: Vista responsive

- Activa el modo dispositivo movil en el navegador.
- Verifica que el sitio se adapte.
- Toma captura.
- Guarda en `evidencias/responsive/`.

### Prueba 6: Incremento final

- Completa estado final, checklist, decisiones y mejoras.
- Toma captura de cada modulo.
- Guarda en `evidencias/incremento/`.

### Prueba 7: Informe final

- Pulsa el boton Generar informe final PDF.
- Guarda el PDF generado.
- Toma captura del proceso.
- Guarda en `evidencias/informe-final/`.

---

## 10. Documentos que debes completar

En la carpeta `docs` encontraras plantillas. Debes completarlas con tus propias palabras.

| Archivo | Que debes hacer |
|---|---|
| `01-guion-exposicion.md` | Preparar el orden de tu exposicion |
| `02-decisiones-tecnicas.md` | Justificar las herramientas y decisiones usadas |
| `03-plan-mejora-continua.md` | Proponer mejoras futuras |
| `04-checklist-final.md` | Marcar requisitos y evidencias |
| `05-informe-incremento.md` | Explicar la mejora aplicada |
| `06-guia-evidencias.md` | Revisar que capturas debes guardar |
| `07-preguntas-defensa.md` | Prepararte para responder preguntas |
| `08-rubrica.md` | Entender como se evaluara tu entrega |
| `09-glosario-tecnico.md` | Consultar terminos importantes |
| `10-guia-clase-profunda.md` | Leer la guia conceptual de la semana |

---

## 11. Como argumentar decisiones tecnicas

Argumentar no es decir que usaste algo. Argumentar es explicar por que lo usaste y que beneficio aporto.

Ejemplo debil:

```text
Use Bootstrap.
```

Ejemplo correcto:

```text
Use Bootstrap porque facilita crear una interfaz responsive, mejora la organizacion visual y permite usar componentes como botones, formularios y tarjetas sin construirlos desde cero.
```

Ejemplo debil:

```text
Use JSON Server.
```

Ejemplo correcto:

```text
Use JSON Server porque permite simular una base de datos local, guardar registros reales durante la practica y probar operaciones basicas sin construir un backend completo.
```

---

## 12. Como preparar la exposicion

Tu exposicion debe seguir este orden:

1. Presentacion del proyecto.
2. Problema o necesidad que resuelve.
3. Publico objetivo.
4. Tecnologias utilizadas.
5. Estructura del proyecto.
6. Demostracion del sitio funcionando.
7. Pruebas realizadas.
8. Correcciones o mejoras aplicadas.
9. Decisiones tecnicas justificadas.
10. Plan de mejora continua.
11. Conclusion del aprendizaje.

No debes improvisar. Usa `docs/01-guion-exposicion.md`.

---

## 13. Comandos utiles

```bash
npm install
```
Instala las dependencias.

```bash
npm run start
```
Ejecuta Vite y JSON Server.

```bash
npm run check
```
Revisa si existen archivos y carpetas obligatorias.

```bash
npm run reset-db
```
Restaura la base de datos inicial.

```bash
npm run evidencias
```
Crea las carpetas de evidencias si no existen.

---

## 14. Que debes entregar en Moodle

Entrega un ZIP o enlace al repositorio con:

1. Proyecto completo.
2. `README_ENTREGA.md` diligenciado.
3. Documentos de `docs` completos.
4. Evidencias organizadas en sus carpetas.
5. Captura de consola sin errores criticos.
6. Captura de JSON Server funcionando.
7. Captura del proyecto funcionando.
8. Captura responsive.
9. Captura del incremento final.
10. Informe final PDF generado.

---

## 15. Criterios de evaluacion

| Criterio | Porcentaje |
|---|---:|
| Funcionalidad incremental demostrable | 25% |
| Integracion correcta con JSON Server | 15% |
| Validaciones y pruebas finales | 15% |
| Checklist de requisitos completo | 10% |
| Evidencias organizadas | 10% |
| Argumentacion de decisiones tecnicas | 10% |
| Informe final o presentacion preparada | 10% |
| Calidad visual y usabilidad | 5% |

---

## 16. Recomendacion final

Piensa en esta actividad como una entrega profesional. Tu objetivo no es solamente que el sitio funcione. Tu objetivo es poder demostrar que funciona, explicar por que lo construiste asi, justificar tus decisiones tecnicas y proponer como podria mejorar en una nueva version.
