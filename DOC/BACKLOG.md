# BACKLOG – DND

**Proyecto:** DND – Plataforma de gestión de personajes de rol  
**Desarrollador:** Javier Blanco García  
**Asignatura:** Framework  
**Versión del documento:** 1.0  
**Estado:** Planificación inicial

---

# 1. Introducción

Este documento recoge la planificación del desarrollo de DND mediante un backlog de tareas.

El backlog contiene las funcionalidades, mejoras y trabajos técnicos necesarios para construir la primera versión funcional de la aplicación.

Las tareas se organizarán mediante épicas, prioridades, estados y criterios de aceptación. Esta organización permitirá controlar el progreso del proyecto y facilitará la distribución del trabajo entre el desarrollador y los agentes personalizados de GitHub Copilot.

El backlog inicial está compuesto por **60 tareas distribuidas en 8 épicas**.

# 2. Objetivos del backlog

- Organizar el desarrollo en tareas pequeñas y manejables.
- Establecer prioridades según la importancia de cada funcionalidad.
- Facilitar el seguimiento del progreso.
- Relacionar las tareas con GitHub Issues.
- Facilitar la asignación de tareas a los agentes personalizados de Copilot.
- Evitar desarrollar funcionalidades fuera del alcance de la primera versión.
- Mantener una planificación que permita ampliar el proyecto en el futuro.

# 3. Organización y convenciones

## 3.1. Identificadores

Cada tarea tendrá un identificador único siguiendo el formato:

`DND-XXX`

Ejemplos:

- DND-001
- DND-002
- DND-003

Estos identificadores permitirán localizar las tareas fácilmente dentro de la documentación.

Cuando las tareas se creen en GitHub, se podrán relacionar con sus correspondientes números de Issue.

## 3.2. Prioridades

| Prioridad | Significado |
|---|---|
| P0 | Imprescindible para completar la primera versión |
| P1 | Importante para el funcionamiento de la aplicación |
| P2 | Mejora complementaria |
| P3 | Funcionalidad futura o ampliación |

## 3.3. Estados

| Estado | Significado |
|---|---|
| Pendiente | Todavía no se ha comenzado |
| En progreso | Se está desarrollando |
| Completada | Se ha implementado y revisado |
| Parcial | Existe una versión limitada o demostrativa, pero no cumple todo el alcance de la tarea |
| Bloqueada | No puede continuar por algún impedimento |

Todas las tareas comenzarán inicialmente en estado pendiente.

## 3.4. Etiquetas de GitHub

Se utilizarán las siguientes etiquetas para clasificar las Issues:

| Etiqueta | Utilización |
|---|---|
| `setup` | Configuración del proyecto |
| `frontend` | Interfaz y componentes React |
| `firebase` | Autenticación y base de datos |
| `api` | Integración con servicios externos |
| `characters` | Gestión de personajes |
| `testing` | Pruebas y calidad |
| `documentation` | Documentación |
| `deployment` | Publicación y despliegue |
| `copilot` | Agentes e inteligencia artificial |
| `bug` | Corrección de errores |
| `enhancement` | Mejoras y nuevas funcionalidades |

# 4. Épicas del proyecto

El proyecto se divide en ocho épicas principales:

| Código | Épica | Objetivo |
|---|---|---|
| EP-01 | Configuración y entorno | Preparar el entorno de desarrollo |
| EP-02 | Diseño e interfaz | Construir la parte visual |
| EP-03 | Integración con D&D API | Obtener información del juego |
| EP-04 | Firebase y autenticación | Gestionar usuarios y almacenamiento |
| EP-05 | Gestión de personajes | Implementar el CRUD de personajes |
| EP-06 | Pruebas y calidad | Verificar el funcionamiento |
| EP-07 | GitHub y despliegue | Gestionar versiones y publicación |
| EP-08 | Agentes de Copilot y documentación | Organizar los agentes y documentar |

---

# 5. Backlog de tareas

## EP-01. Configuración y entorno

**Objetivo:** preparar el entorno técnico y la estructura inicial del proyecto.

| ID | Tarea | Prioridad | Estado |
|---|---|---|---|
| DND-001 | Crear el repositorio de GitHub | P0 | Pendiente |
| DND-002 | Crear el proyecto React utilizando Vite | P0 | Pendiente |
| DND-003 | Instalar y configurar Bootstrap 5 | P0 | Pendiente |
| DND-004 | Instalar y configurar React Router | P0 | Pendiente |
| DND-005 | Crear la estructura inicial de carpetas | P0 | Pendiente |
| DND-006 | Configurar ESLint para mantener un código consistente | P1 | Pendiente |

**Criterios de aceptación:**

- El proyecto se ejecuta correctamente en local.
- React y Vite están configurados.
- Bootstrap está disponible.
- La navegación está preparada.
- Existe una estructura organizada.
- ESLint puede detectar errores de formato y código.

## EP-02. Diseño e interfaz

**Objetivo:** desarrollar la estructura visual de la aplicación y sus principales páginas.

| ID | Tarea | Prioridad | Estado |
|---|---|---|---|
| DND-007 | Definir la identidad visual de DND | P1 | Pendiente |
| DND-008 | Crear el componente Header | P1 | Pendiente |
| DND-009 | Crear el componente Footer | P2 | Pendiente |
| DND-010 | Diseñar la página de inicio | P0 | Completada |
| DND-011 | Diseñar el panel principal del usuario | P0 | Completada |
| DND-012 | Diseñar la ficha visual de personaje | P0 | Completada |
| DND-013 | Adaptar la interfaz a dispositivos móviles | P1 | Completada |

**Criterios de aceptación:**

- La interfaz mantiene una identidad visual coherente.
- Los componentes comunes son reutilizables.
- Las páginas principales están construidas.
- La ficha de personaje presenta la información de forma clara.
- La aplicación se adapta a diferentes resoluciones.

## EP-03. Integración con D&D 5e API

**Objetivo:** conectar la aplicación con la API externa para consultar información del juego.

API de referencia: `https://www.dnd5eapi.co/api/2014`

Documentación: https://docs.dnd5eapi.co/

Se utilizará como referencia la versión 2014 basada en SRD 5.1.

| ID | Tarea | Prioridad | Estado |
|---|---|---|---|
| DND-014 | Documentar los endpoints necesarios de la API | P0 | Completada |
| DND-015 | Crear el servicio de comunicación con la API | P0 | Completada |
| DND-016 | Obtener el listado de clases disponibles | P0 | Completada |
| DND-017 | Obtener el listado de razas disponibles | P0 | Completada |
| DND-018 | Consultar los detalles de clases y razas | P1 | Completada |
| DND-019 | Obtener información de habilidades y atributos | P1 | Completada |
| DND-020 | Obtener información de equipamiento y conjuros | P2 | Completada |
| DND-021 | Gestionar errores y estados de carga de las consultas | P1 | Parcial (errores de servicio cubiertos; sin consulta API integrada ni estado de carga en el formulario) |

> **Nota:** DND-019 y DND-020 están implementadas en el servicio de datos: existen funciones para consultar habilidades, puntuaciones de habilidad, equipamiento y conjuros. DND-021 es parcial: el servicio normaliza respuestas y maneja errores, pero el formulario usa opciones demo y no muestra estados de carga de consultas API. Esto no implica que exista una interfaz completa de inventario o gestión visual de conjuros.

**Criterios de aceptación:**

- La aplicación puede realizar consultas a la API.
- Los datos se reciben y procesan correctamente.
- Las clases y razas pueden mostrarse en formularios.
- Los detalles se pueden consultar cuando sean necesarios.
- Se muestran mensajes adecuados cuando existe un error.
- La aplicación no depende de la API para recuperar los personajes ya guardados.

## EP-04. Firebase y autenticación

**Objetivo:** implementar el sistema de usuarios y conectar la aplicación con Firebase.

| ID | Tarea | Prioridad | Estado |
|---|---|---|---|
| DND-022 | Crear el proyecto Firebase y configurar la aplicación web | P0 | Pendiente |
| DND-023 | Configurar Firebase Authentication | P0 | Pendiente |
| DND-024 | Implementar el registro de usuarios | P0 | Pendiente |
| DND-025 | Implementar inicio y cierre de sesión | P0 | Pendiente |
| DND-026 | Crear AuthContext para gestionar el usuario autenticado | P0 | Pendiente |
| DND-027 | Implementar rutas privadas | P0 | Pendiente |
| DND-028 | Crear la estructura de colecciones en Firestore | P0 | Pendiente |
| DND-029 | Configurar las reglas de seguridad de Firestore | P0 | Pendiente |

**Criterios de aceptación:**

- Los usuarios pueden registrarse.
- Los usuarios pueden iniciar y cerrar sesión.
- La aplicación reconoce al usuario autenticado.
- Las páginas privadas requieren autenticación.
- Los personajes quedan asociados a su propietario.
- Las reglas de Firestore impiden el acceso no autorizado.
- La configuración local se realiza mediante variables de entorno.

## EP-05. Gestión de personajes

**Objetivo:** implementar las operaciones principales de creación y administración de personajes.

| ID | Tarea | Prioridad | Estado |
|---|---|---|---|
| DND-030 | Definir el modelo de datos de los personajes | P0 | Completada |
| DND-031 | Crear el formulario de creación de personajes | P0 | Completada |
| DND-032 | Integrar las clases y razas en el formulario | P0 | Parcial (opciones demo; el formulario no consulta la API en vivo) |
| DND-033 | Implementar la asignación de atributos principales | P0 | Completada |
| DND-034 | Implementar el cálculo de valores derivados | P1 | Completada |
| DND-035 | Guardar personajes en Firestore | P0 | Pendiente (sin integración activa con Firestore) |
| DND-036 | Mostrar el listado de personajes del usuario | P0 | Parcial (listado de datos demo en memoria) |
| DND-037 | Implementar la edición de personajes | P0 | Parcial (edición demo en memoria) |
| DND-038 | Implementar la eliminación de personajes | P0 | Parcial (eliminación demo en memoria) |
| DND-039 | Crear la vista de detalle de un personaje | P0 | Parcial (fichas demo, sin persistencia) |

> **Nota:** La interfaz ofrece una demostración CRUD en memoria para DND-036 a DND-039; no equivale a completar las tareas de gestión persistente. DND-035 sigue pendiente. Los cambios de demostración se pierden al recargar la página.

**Criterios de aceptación:**

- Se pueden crear personajes con sus datos principales.
- Se pueden seleccionar clases y razas disponibles.
- Se pueden asignar los seis atributos principales.
- Los valores derivados se calculan correctamente según las reglas implementadas.
- La demostración permite consultar, editar y eliminar personajes en memoria; estas tareas siguen parciales hasta completar la gestión persistente.
- La creación y modificación del CRUD demostrado se mantienen solo mientras se ejecuta la aplicación en memoria.
- La persistencia real en Firestore, el aislamiento por usuario y la conservación al cerrar y volver a abrir la aplicación quedan pendientes de integración definitiva.

## EP-06. Pruebas y calidad

**Objetivo:** verificar que las funcionalidades desarrolladas funcionan correctamente y corregir los errores encontrados.

| ID | Tarea | Prioridad | Estado |
|---|---|---|---|
| DND-040 | Configurar Vitest y React Testing Library | P1 | Completada |
| DND-041 | Crear pruebas del sistema de autenticación | P1 | Bloqueada (Firebase Authentication no configurada) |
| DND-042 | Crear pruebas de creación y validación de personajes | P1 | Completada |
| DND-043 | Crear pruebas de los servicios Firebase y API | P1 | Completada |
| DND-044 | Comprobar las reglas de seguridad de Firestore | P0 | Bloqueada (rules no desplegadas ni verificables) |
| DND-045 | Corregir errores y revisar el diseño responsive | P1 | Completada |

**Criterios de aceptación:**

- El entorno de pruebas está configurado.
- Las funcionalidades principales tienen pruebas.
- Los errores detectados se corrigen.
- Las reglas de seguridad se comprueban.
- La aplicación funciona correctamente en diferentes resoluciones.

## EP-07. GitHub y despliegue

**Objetivo:** organizar el control de versiones y publicar la aplicación.

| ID | Tarea | Prioridad | Estado |
|---|---|---|---|
| DND-046 | Crear las ramas principales `main` y `dev` | P0 | Bloqueada (solo existe rama main local; creación/rama remota reservada al usuario) |
| DND-047 | Establecer una convención de nombres para commits | P1 | Completada |
| DND-048 | Configurar GitHub Actions | P0 | Completada (CI ejecuta lint, pruebas y build; no publica Pages) |
| DND-049 | Configurar Vite para GitHub Pages | P0 | Completada |
| DND-050 | Publicar la aplicación en GitHub Pages | P0 | Bloqueada (la publicación en Pages está reservada al usuario) |
| DND-051 | Comprobar el despliegue después de integrar cambios mediante PR | P1 | Pendiente (depende de DND-050) |

**Criterios de aceptación:**

- Existen las ramas `main` y `dev`.
- Los commits siguen una convención coherente.
- GitHub Actions ejecuta la compilación.
- Vite está configurado para la ruta del repositorio.
- La aplicación está publicada y accesible.
- Los cambios integrados en la rama estable pueden desplegarse automáticamente.

## EP-08. Agentes de Copilot y documentación

**Objetivo:** organizar el uso de inteligencia artificial y mantener documentado el desarrollo.

| ID | Tarea | Prioridad | Estado |
|---|---|---|---|
| DND-052 | Configurar agentes personalizados de Copilot | P1 | Completada |
| DND-053 | Crear el archivo principal AGENTS.md | P1 | Completada |
| DND-054 | Configurar los agentes especializados | P1 | Completada |
| DND-055 | Documentar la metodología de trabajo con agentes | P1 | Completada |
| DND-056 | Documentar la arquitectura y el modelo de datos | P0 | Completada |
| DND-057 | Documentar el flujo de trabajo y las Issues | P1 | Completada |
| DND-058 | Crear un manual básico de usuario | P1 | Completada |
| DND-059 | Documentar pruebas, incidencias y soluciones | P1 | Completada |
| DND-060 | Preparar la presentación y defensa del proyecto | P0 | Completada |

**Criterios de aceptación:**

- Los agentes personalizados de Copilot están configurados.
- Los agentes tienen responsabilidades definidas.
- Existen instrucciones para evitar modificaciones no deseadas.
- La arquitectura y la base de datos están documentadas.
- El flujo de trabajo está explicado.
- Existe un manual básico de usuario.
- Se documentan las pruebas y problemas relevantes.
- La presentación final está preparada.

---

# 6. Planificación por versiones

Las tareas se organizarán en versiones para desarrollar el proyecto progresivamente.

| Versión | Objetivo | Épicas relacionadas |
|---|---|---|
| V0.1 | Fundación del proyecto y entorno | EP-01 |
| V0.2 | Interfaz e integración de datos del juego | EP-02 y EP-03 |
| V0.3 | Usuarios y autenticación | EP-04 |
| V0.4 | Gestión completa de personajes | EP-05 |
| V0.5 | Pruebas y corrección de errores | EP-06 |
| V0.6 | Publicación de la aplicación | EP-07 |
| V1.0 | Entrega académica y documentación | EP-08 |

Las versiones podrán solaparse cuando una tarea no dependa estrictamente de la finalización de la anterior.

# 7. Flujo de trabajo de las tareas

Cada tarea seguirá el siguiente procedimiento:

1. Seleccionar una tarea pendiente del backlog.
2. Comprobar sus criterios de aceptación.
3. Crear una GitHub Issue si todavía no existe.
4. Crear una rama de trabajo a partir de `dev`.
5. Implementar la funcionalidad.
6. Ejecutar las pruebas necesarias.
7. Revisar los cambios realizados.
8. Crear un Pull Request hacia `dev`.
9. Integrar los cambios después de su revisión.
10. Actualizar el estado de la tarea.

Cuando se complete una funcionalidad, se actualizará también el estado correspondiente en este documento.

# 8. Convención de commits

Se utilizará una convención sencilla para mantener el historial de Git organizado.

| Prefijo | Utilización | Ejemplo |
|---|---|---|
| `feat` | Nueva funcionalidad | `feat: añadir registro de usuarios` |
| `fix` | Corrección de errores | `fix: corregir validación del formulario` |
| `docs` | Documentación | `docs: actualizar backlog` |
| `style` | Cambios visuales o formato | `style: mejorar ficha de personaje` |
| `refactor` | Mejoras internas del código | `refactor: separar servicio de personajes` |
| `test` | Añadir o modificar pruebas | `test: añadir pruebas de autenticación` |
| `chore` | Configuración y mantenimiento | `chore: configurar vite` |

# 9. Relación entre Copilot y el backlog

Los agentes personalizados de Copilot trabajarán a partir de las tareas definidas en el backlog.

La asignación será orientativa:

| Agente | Tareas principales |
|---|---|
| Coordinator | Organización y seguimiento general |
| Frontend | EP-01 y EP-02, además de las interfaces de EP-05 |
| D&D Data | EP-03 |
| Firebase | EP-04 y servicios de datos de EP-05 |
| QA | EP-06 |
| Documentation | EP-08 |

El desarrollador será responsable de coordinar a los agentes, revisar el código y aprobar las integraciones.

Ningún agente deberá modificar funcionalidades ajenas a su tarea sin autorización.

# 10. Seguimiento del progreso

El progreso se controlará mediante GitHub Issues y este documento.

Cada vez que se complete una tarea:

- Se actualizará su estado.
- Se revisarán sus criterios de aceptación.
- Se enlazará con el Pull Request correspondiente.
- Se cerrará la Issue de GitHub cuando se haya integrado y comprobado el trabajo.

El backlog podrá modificarse durante el desarrollo si aparecen nuevas necesidades, errores o cambios justificados en los requisitos.

Las nuevas tareas deberán mantener el mismo formato de identificación y clasificación.

# 11. Alcance final de la V1.0

Para considerar terminada la primera versión del proyecto deberán cumplirse los siguientes requisitos:

- [ ] Aplicación React funcional.
- [ ] Diseño responsive con Bootstrap.
- [ ] Registro e inicio de sesión.
- [ ] Integración con Firebase Authentication.
- [ ] Almacenamiento en Cloud Firestore.
- [ ] Reglas de seguridad configuradas.
- [ ] Integración con D&D 5e API.
- [ ] Creación de personajes.
- [ ] Consulta de personajes.
- [ ] Edición de personajes.
- [ ] Eliminación de personajes.
- [ ] Pruebas de las funcionalidades principales.
- [ ] Repositorio organizado con `main` y `dev`.
- [ ] Despliegue mediante GitHub Actions y GitHub Pages.
- [ ] Documentación técnica.
- [ ] Documentación del uso de Copilot y sus agentes.
- [ ] Presentación y defensa del proyecto.

---

# 12. Conclusión

Este backlog establece una planificación inicial para desarrollar DND de forma organizada y progresiva.

Las 60 tareas permiten dividir el proyecto en partes manejables, controlar su evolución y facilitar el trabajo con agentes de inteligencia artificial.

La prioridad principal será completar una primera versión funcional centrada en la autenticación y la gestión de personajes, dejando las funcionalidades más avanzadas para futuras versiones.

El backlog se mantendrá actualizado durante todo el desarrollo y servirá como referencia para las GitHub Issues, los Pull Requests y la documentación final del proyecto.