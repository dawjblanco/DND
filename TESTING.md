# Pruebas de DND

## Requisitos y comandos

Instala las dependencias desde la raíz del proyecto:

```bash
npm ci
```

Ejecuta la suite de pruebas automatizadas:

```bash
npm test
```

El script `test` ejecuta `vitest run` una vez. Otras comprobaciones disponibles:

```bash
npm run lint
npm run build
```

## Ubicación y alcance actual

Las pruebas están junto al código de `src`:

| Archivo | Alcance comprobado |
|---|---|
| `src/App.test.jsx` | Navegación e Inicio, Panel y ficha demo; validación y operaciones CRUD de demostración en memoria. |
| `src/pages/Characters/CharacterCreatePage.test.jsx` | Validaciones del formulario, atributos, valores derivados, opciones de raza/clase y manejo de personaje inexistente. |
| `src/services/dnd/dndService.test.js` | Validación de identificadores y manejo de respuestas HTTP, fallos de red y respuestas JSON inválidas del servicio de D&D. |
| `src/services/firebase/characterService.test.js` | Comprueba que Firebase permanece desactivado sin integración/configuración activa y que las operaciones no acceden a persistencia. |

La configuración de Vitest está en `vite.config.js`: usa el entorno `jsdom` y `src/test/setup.js`.

En la ejecución verificada para esta documentación, `npm test` informó **4 archivos de prueba y 28 pruebas superadas**. No hay un informe de porcentaje de cobertura configurado; el número de pruebas no representa un porcentaje de cobertura del código.

## Limitaciones conocidas

- Firebase Authentication y Cloud Firestore todavía no están integrados ni configurados en la aplicación. No hay pruebas de autenticación ni de persistencia real; la prueba del servicio Firebase verifica que se mantenga desactivado.
- La creación, edición y eliminación disponibles en la interfaz son una demostración en memoria. No sobreviven a una recarga.
- La ficha de creación usa opciones de demostración; estas pruebas no verifican una integración en vivo con la API de D&D.
- La suite no verifica reglas desplegadas de Firestore ni un despliegue en GitHub Pages.
