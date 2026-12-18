# WORKFLOW – Flujo de trabajo de DND

**Proyecto:** DND – Plataforma de gestión de personajes de rol  
**Desarrollador:** Javier Blanco García  
**Asignatura:** Framework  
**Control de versiones:** Git y GitHub  
**Herramienta de IA:** GitHub Copilot en Visual Studio Code
**Versión del documento:** 1.0  
**Estado:** Planificación inicial; no describe un flujo de publicación ya operativo

---

# 1. Introducción

Este documento define la metodología de trabajo que se seguirá durante el desarrollo de DND.

El objetivo es establecer un procedimiento organizado para gestionar el código, las tareas, las versiones y la colaboración entre el desarrollador y los agentes de inteligencia artificial.

Se utilizarán Git y GitHub para controlar los cambios del proyecto, gestionar las tareas mediante Issues y revisar las modificaciones mediante Pull Requests.

Además, se utilizarán agentes personalizados de Copilot para apoyar el desarrollo de frontend, Firebase, API, pruebas y documentación.

# 2. Herramientas de trabajo

| Herramienta | Utilización |
|---|---|
| Visual Studio Code | Edición y revisión del código |
| GitHub Copilot en VS Code | Desarrollo asistido por agentes de IA |
| Git | Control de versiones |
| GitHub | Repositorio y organización |
| GitHub Issues | Gestión de tareas |
| GitHub Pull Requests | Revisión e integración de cambios |
| GitHub Actions | CI de lint, pruebas y compilación; no publica la aplicación |
| React y Vite | Desarrollo de la aplicación |
| Firebase | Autenticación y almacenamiento |

# 3. Organización del repositorio

El proyecto estará alojado en GitHub.

Se utilizará un único repositorio para almacenar el código fuente, la configuración y la documentación.

La siguiente estructura es orientativa; las rutas de documentación reflejan la organización actual:

```text
DND/
│
├── public/
├── src/
├── DOC/
│   ├── DESCRIPCION.md
│   ├── BACKLOG.md
│   ├── ARCHITECTURE.md
│   ├── DATABASE.md
│   ├── WORKFLOW.md
│   └── PRESENTACION.md
│
├── .github/
│   └── workflows/
│       └── ci.yml
│
├── .env.example
├── .gitignore
├── AGENTS.md
├── MANUAL_USUARIO.md
├── README.md
├── TESTING.md
├── package.json
└── vite.config.js
```

La carpeta `src` contendrá la aplicación React.

La documentación técnica está en `DOC/`; `README.md`, `AGENTS.md`, `MANUAL_USUARIO.md` y `TESTING.md` están en la raíz.

La carpeta `.github` almacenará los archivos de configuración de GitHub Actions.

# 4. Estrategia de ramas

Se utilizará un flujo de trabajo basado en dos ramas principales y ramas temporales para desarrollar funcionalidades.

## 4.1. Rama main

La rama `main` contendrá la versión estable del proyecto.

Características:

- Contendrá código revisado.
- No se utilizará para desarrollar funcionalidades directamente.
- Será la rama desde la que se publicará la aplicación.
- Recibirá cambios mediante Pull Requests desde `dev`.

## 4.2. Rama dev

La rama `dev` será la rama principal de desarrollo.

Características:

- Recibirá las nuevas funcionalidades.
- Integrará las correcciones.
- Permitirá probar los cambios antes de publicarlos.
- Servirá como origen para las ramas temporales.

## 4.3. Ramas temporales

Para cada funcionalidad o corrección se creará una rama específica.

Se utilizarán los siguientes prefijos:

| Prefijo | Utilización | Ejemplo |
|---|---|---|
| `feature/` | Nueva funcionalidad | `feature/crear-personaje` |
| `fix/` | Corrección de errores | `fix/error-login` |
| `docs/` | Documentación | `docs/actualizar-architecture` |
| `test/` | Pruebas | `test/personajes` |
| `refactor/` | Reorganización del código | `refactor/servicios-firebase` |
| `chore/` | Configuración y mantenimiento | `chore/configurar-vite` |

Ejemplos de ramas para DND:

```text
main
dev

feature/registro-usuarios
feature/login
feature/crear-personaje
feature/listar-personajes
feature/integracion-dnd-api

fix/error-autenticacion
docs/actualizar-backlog
test/crear-personaje
```

# 5. Flujo de trabajo de Git

El desarrollo seguirá un procedimiento común para todas las tareas.

## 5.1. Crear una rama de trabajo

Antes de empezar una funcionalidad, se actualizará la rama `dev`.

```bash
git checkout dev
git pull origin dev
```

Después se creará una rama nueva:

```bash
git checkout -b feature/crear-personaje
```

La rama se creará siempre a partir de `dev`, no de `main`.

## 5.2. Desarrollar la funcionalidad

Se implementará únicamente la tarea asignada.

Durante el desarrollo se realizarán commits pequeños y descriptivos.

Antes de finalizar se comprobará que:

- El código funciona.
- No existen errores evidentes.
- Las pruebas correspondientes se ejecutan correctamente.
- No se han modificado archivos ajenos a la tarea sin necesidad.

## 5.3. Subir los cambios a GitHub

Se añadirán los archivos modificados:

```bash
git add .
```

Se realizará el commit:

```bash
git commit -m "feat: crear formulario de personajes"
```

Se subirá la rama:

```bash
git push -u origin feature/crear-personaje
```

## 5.4. Crear Pull Request

Desde GitHub se creará un Pull Request con:

- Rama origen: `feature/crear-personaje`.
- Rama destino: `dev`.

El Pull Request deberá explicar:

- Qué funcionalidad se ha desarrollado.
- Qué archivos se han modificado.
- Qué pruebas se han realizado.
- Qué Issue resuelve.

Una vez revisado y aprobado, se integrará en `dev`.

## 5.5. Publicar una versión estable

Cuando `dev` contenga una versión funcional y revisada, se creará un Pull Request:

- Rama origen: `dev`.
- Rama destino: `main`.

Después de revisar los cambios, se integrarán en `main`.

El despliegue automático es el flujo objetivo, no una publicación disponible. Según el estado reflejado en el backlog y la guía de presentación, Pages está pendiente y reservada al usuario; estos pasos no certifican que el repositorio publique actualmente.

# 6. Convención de commits

Se utilizará una convención de commits sencilla basada en el tipo de cambio realizado.

Formato:

```text
tipo: descripción breve
```

| Tipo | Descripción | Ejemplo |
|---|---|---|
| `feat` | Nueva funcionalidad | `feat: añadir registro de usuarios` |
| `fix` | Corrección de errores | `fix: corregir validación del login` |
| `docs` | Documentación | `docs: actualizar database` |
| `style` | Cambios de estilo | `style: mejorar ficha de personaje` |
| `refactor` | Reorganización interna | `refactor: separar servicios de firebase` |
| `test` | Pruebas | `test: añadir pruebas de personajes` |
| `chore` | Configuración | `chore: configurar github actions` |

Los mensajes deberán ser claros y describir el cambio realizado.

Se evitarán mensajes poco descriptivos como:

```text
cambios
arreglos
actualizacion
prueba
```

# 7. Gestión de tareas mediante GitHub Issues

GitHub Issues será el sistema utilizado para organizar el trabajo.

Cada tarea del backlog podrá convertirse en una Issue.

## 7.1. Relación con BACKLOG.md

El documento `BACKLOG.md` contiene 60 tareas identificadas desde `DND-001` hasta `DND-060`.

Cada tarea tendrá su correspondiente Issue cuando se incorpore al desarrollo.

Ejemplo:

| Identificador interno | Issue de GitHub | Descripción |
|---|---|---|
| DND-001 | #1 | Crear repositorio |
| DND-002 | #2 | Configurar React y Vite |
| DND-003 | #3 | Instalar Bootstrap |
| DND-004 | #4 | Configurar React Router |

Los números de Issue serán asignados automáticamente por GitHub.

Los identificadores `DND-XXX` se mantendrán para relacionar las tareas con la documentación.

## 7.2. Etiquetas

Se utilizarán etiquetas para clasificar las tareas.

| Etiqueta | Color orientativo | Utilización |
|---|---|---|
| `setup` | Gris | Configuración |
| `frontend` | Azul | Interfaz |
| `firebase` | Naranja | Firebase |
| `api` | Verde | API externa |
| `characters` | Morado | Personajes |
| `testing` | Amarillo | Pruebas |
| `documentation` | Azul claro | Documentación |
| `deployment` | Verde oscuro | Despliegue |
| `copilot` | Violeta | Agentes IA |
| `bug` | Rojo | Errores |
| `enhancement` | Turquesa | Mejoras |

## 7.3. Plantilla de Issue

Las Issues deberán seguir una estructura común.

```markdown
## Identificación

- ID del backlog: DND-XXX
- Épica: EP-XX
- Prioridad: P0 / P1 / P2 / P3
- Etiqueta: frontend / firebase / api / ...

## Descripción

Explicar qué se necesita desarrollar.

## Objetivo

Indicar qué se pretende conseguir.

## Criterios de aceptación

- [ ] Criterio 1.
- [ ] Criterio 2.
- [ ] Criterio 3.

## Pruebas

Indicar cómo se comprobará el funcionamiento.

## Documentación relacionada

Indicar los documentos técnicos afectados.
```

# 8. Pull Requests

Los Pull Requests permitirán revisar los cambios antes de integrarlos en otra rama.

## 8.1. Plantilla de Pull Request

```markdown
## Descripción

Explicar los cambios realizados.

## Issue relacionada

Closes #NUMERO

## Cambios realizados

- Cambio 1.
- Cambio 2.
- Cambio 3.

## Comprobaciones

- [ ] La aplicación funciona.
- [ ] Se han ejecutado las pruebas.
- [ ] No existen errores conocidos.
- [ ] La documentación está actualizada.
- [ ] Se han revisado los cambios.

## Tipo de integración

- [ ] feature -> dev
- [ ] dev -> main
```

## 8.2. Revisión

Antes de aceptar un Pull Request se comprobará:

- Que resuelve la tarea indicada.
- Que no introduce errores.
- Que respeta la arquitectura.
- Que no incluye archivos innecesarios.
- Que las pruebas se han ejecutado.
- Que no expone credenciales ni secretos.
- Que la documentación está actualizada cuando corresponde.

# 9. Organización del trabajo con agentes de Copilot

GitHub Copilot en VS Code se utilizará como herramienta de apoyo durante el desarrollo.

El proyecto contará con diferentes agentes especializados.

| Agente | Responsabilidad |
|---|---|
| Coordinator | Coordinar las tareas y revisar el trabajo |
| Frontend | Desarrollar páginas y componentes React |
| Firebase | Implementar autenticación y Firestore |
| D&D Data | Integrar la API externa |
| QA | Realizar pruebas y revisar errores |
| Documentation | Mantener los documentos técnicos |

## 9.1. Procedimiento para asignar tareas

Cada agente recibirá una tarea concreta relacionada con una Issue.

El procedimiento será:

1. Consultar el backlog.
2. Seleccionar una Issue pendiente.
3. Revisar la documentación relacionada.
4. Crear o utilizar la rama correspondiente.
5. Desarrollar únicamente el trabajo asignado.
6. Ejecutar las comprobaciones necesarias.
7. Informar de los archivos modificados.
8. Explicar las decisiones técnicas.
9. Preparar los cambios para su revisión.

## 9.2. Normas para los agentes

Todos los agentes deberán respetar las siguientes normas:

- Leer el archivo `AGENTS.md` antes de trabajar.
- Consultar `ARCHITECTURE.md` para respetar la estructura.
- Consultar `DATABASE.md` cuando se modifique el modelo de datos.
- Trabajar sobre una tarea concreta.
- No modificar archivos ajenos a su responsabilidad.
- No instalar dependencias sin justificarlo.
- No introducir información inventada en la base de datos.
- No modificar las reglas de seguridad sin revisar sus consecuencias.
- No realizar cambios directamente en `main`.
- No integrar cambios sin revisión humana.
- Informar de cualquier problema encontrado.

## 9.3. Responsabilidad del desarrollador

Aunque se utilicen agentes de inteligencia artificial, el desarrollador será responsable del proyecto.

Deberá:

- Definir las tareas.
- Revisar las propuestas de los agentes.
- Comprobar el funcionamiento del código.
- Aprobar las integraciones.
- Mantener la documentación.
- Tomar las decisiones técnicas.
- Comprobar que se cumplen los requisitos de la asignatura.

# 10. Pruebas antes de integrar cambios

Antes de integrar una rama en `dev`, se realizarán las comprobaciones correspondientes.

Comandos de comprobación definidos actualmente en `package.json`:

```bash
npm ci
npm run build
npm test
npm run lint
```

Estos comandos permitirán:

- Instalar las dependencias de forma reproducible.
- Comprobar que se genera la compilación.
- Ejecutar las pruebas automatizadas y ESLint.

Los scripts deberán estar definidos en `package.json`.

Si una tarea afecta a Firebase, también se comprobarán las reglas de seguridad correspondientes.

# 11. Integración continua y publicación

El workflow actual es `.github/workflows/ci.yml`. Se ejecuta en `push` y `pull_request` dirigidos a `main` o `dev`, usa Node.js 24 e instala dependencias con `npm ci`; después ejecuta `npm run lint`, `npm test` y `npm run build`. No contiene un paso de publicación.

GitHub Pages es un objetivo distinto y permanece pendiente/reservado al usuario según el backlog. No se debe presentar la CI como despliegue ni afirmar que la aplicación está publicada. La publicación no modificará los datos de Firebase.

# 12. Gestión de versiones

Se utilizará un sistema de versiones progresivo.

| Versión | Descripción |
|---|---|
| V0.1 | Configuración inicial |
| V0.2 | Interfaz e integración con D&D API |
| V0.3 | Autenticación y Firebase |
| V0.4 | CRUD de personajes |
| V0.5 | Pruebas y correcciones |
| V0.6 | Despliegue |
| V1.0 | Primera versión académica completa |

Cada versión deberá contar con una serie de funcionalidades terminadas y revisadas.

# 13. Normas de seguridad y buenas prácticas

Durante el desarrollo se seguirán estas normas:

- No subir archivos `.env` al repositorio.
- No publicar credenciales administrativas de Firebase.
- No almacenar contraseñas manualmente.
- Mantener las reglas de Firestore activas.
- No confiar únicamente en las validaciones del frontend.
- Revisar las dependencias instaladas.
- Evitar subir archivos generados innecesarios.
- Mantener actualizada la documentación.

# 14. Seguimiento del progreso

El seguimiento se realizará mediante GitHub Projects o el tablero de Issues.

Se utilizarán los siguientes estados:

| Estado | Significado |
|---|---|
| Todo | Tarea pendiente |
| In Progress | Tarea en desarrollo |
| Review | Pendiente de revisión |
| Done | Tarea completada |

Cada tarea deberá pasar por el proceso correspondiente antes de considerarse terminada.

Una tarea no se marcará como completada únicamente porque el agente haya generado código. Será necesario comprobar que funciona y que cumple los criterios de aceptación.

# 15. Flujo completo de desarrollo

El siguiente diagrama resume el procedimiento que se seguirá durante el proyecto.

```mermaid
flowchart TD
    A["Seleccionar Issue"] --> B["Revisar documentación"]
    B --> C["Crear rama desde dev"]
    C --> D["Asignar tarea"]
    D --> E["Desarrollar funcionalidad"]
    E --> F["Ejecutar pruebas"]
    F --> G{"¿Funciona correctamente?"}
    G -->|No| E
    G -->|Sí| H["Crear Pull Request a dev"]
    H --> I["Revisión humana"]
    I --> J{"¿Aprobado?"}
    J -->|No| E
    J -->|Sí| K["Integrar en dev"]
    K --> L{"¿Versión estable?"}
    L -->|No| A
    L -->|Sí| M["Pull Request dev a main"]
    M --> N["Revisión final"]
    N --> O["Integrar en main"]
    O --> P["GitHub Actions"]
    P --> Q["Publicación en GitHub Pages"]
```

# 16. Conclusión

El flujo de trabajo de DND permitirá desarrollar la aplicación de forma organizada, manteniendo un historial claro de cambios y facilitando la revisión de cada funcionalidad.

Git y GitHub se utilizarán para controlar las versiones, gestionar las tareas y revisar las modificaciones.

Los agentes personalizados de Copilot ayudarán a implementar las diferentes partes del proyecto, pero todas las modificaciones importantes deberán ser revisadas por el desarrollador.

Este procedimiento permitirá mantener una separación entre desarrollo, revisión y publicación, reduciendo errores y facilitando el cumplimiento de los objetivos académicos.