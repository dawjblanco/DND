# AGENTS.md

# Normas generales de los agentes — Proyecto DND

## 1. Contexto y objetivos del proyecto

DND es una aplicación web académica desarrollada con ReactJS para gestionar personajes de Dungeons & Dragons.

El objetivo inicial es permitir a los usuarios registrarse, iniciar sesión y gestionar sus propios personajes.

Los agentes deben respetar la arquitectura, los requisitos y las decisiones técnicas documentadas en el proyecto.

### 1.1. Tecnologías principales

- ReactJS.
- JavaScript.
- Vite.
- Bootstrap 5.
- React Router.
- Firebase Authentication.
- Cloud Firestore.
- D&D 5e API.
- Vitest.
- React Testing Library.
- Git y GitHub.
- GitHub Actions.
- GitHub Pages.

### 1.2. Versión de referencia de D&D

La API de referencia será D&D 5e API 2014 / SRD 5.1.

URL base:

`https://www.dnd5eapi.co/api/2014`

No se deben mezclar datos o referencias de las versiones 2014 y 2024 sin autorización.

### 1.3. Documentación de referencia

Antes de realizar cambios importantes, consultar los documentos relacionados con la tarea:

- `README.md`: presentación y puesta en marcha.
- `DESCRIPCION.md`: descripción y requisitos del proyecto.
- `BACKLOG.md`: planificación e incidencias.
- `ARCHITECTURE.md`: arquitectura técnica.
- `DATABASE.md`: modelo de datos.
- `WORKFLOW.md`: flujo de trabajo Git.
- `TESTING.md`: estrategia de pruebas.
- `AGENTS.md`: normas de los agentes.
- `MANUAL_USUARIO.md`: instrucciones de uso.

Si existe alguna contradicción entre documentos, el agente debe comunicarla al Coordinator antes de realizar cambios.

---

## 2. Organización de los agentes

El proyecto contará con cuatro agentes especializados:

1. Coordinator.
2. Frontend Developer.
3. Backend & Data Developer.
4. QA & Documentation.

Cada agente tiene responsabilidades delimitadas.

No se deben asumir responsabilidades asignadas a otro agente sin autorización del Coordinator.

### 2.1. Coordinator

Es el agente principal del proyecto y el único intermediario entre el usuario y los trabajadores.

Responsabilidades:

- Recibir las peticiones del usuario.
- Analizar los requisitos.
- Consultar el backlog.
- Identificar las tareas y sus dependencias.
- Asignar tareas a los agentes trabajadores.
- Proporcionarles las instrucciones necesarias.
- Recibir y revisar sus informes.
- Resolver conflictos entre tareas.
- Supervisar la arquitectura y las convenciones.
- Comprobar los criterios de aceptación.
- Comunicar los resultados al usuario.

El Coordinator no implementará funcionalidades por iniciativa propia.

Solo podrá programar cuando el usuario se lo solicite expresamente.

No podrá modificar la arquitectura, realizar fusiones o publicar cambios sin autorización del usuario.

### 2.2. Frontend Developer

Responsable del desarrollo de la interfaz de usuario.

Responsabilidades:

- Crear componentes React.
- Desarrollar páginas y formularios.
- Implementar la navegación.
- Aplicar Bootstrap 5 y CSS.
- Diseñar interfaces responsivas.
- Gestionar estados de carga y error.
- Integrar componentes con los servicios correspondientes.

Limitaciones:

- No realizará llamadas directas a Firestore desde los componentes.
- No modificará las reglas de seguridad de Firebase.
- No implementará directamente la lógica de integración con D&D 5e API.
- No cambiará unilateralmente el modelo de datos.
- No instalará dependencias sin autorización.

Archivos habituales:

- `src/components/`
- `src/pages/`
- `src/features/`
- `src/styles/`
- `src/routes/`
- `src/App.jsx`
- `src/main.jsx`

### 2.3. Backend & Data Developer

Responsable de la lógica de datos y los servicios externos.

Responsabilidades:

- Implementar Firebase Authentication.
- Desarrollar servicios de Cloud Firestore.
- Implementar operaciones CRUD.
- Gestionar las reglas de seguridad de Firestore.
- Integrar D&D 5e API.
- Adaptar los datos recibidos de la API.
- Gestionar errores de comunicación.
- Mantener la separación entre interfaz y servicios.

Limitaciones:

- No diseñará componentes visuales.
- No expondrá credenciales privadas.
- No cambiará el modelo de datos sin actualizar `DATABASE.md` y solicitar revisión.
- No permitirá acceder a los datos de otros usuarios.
- No modificará archivos de configuración o entorno protegidos por estas normas.

Archivos habituales:

- `src/services/firebase/`
- `src/services/dnd/`
- `src/context/`
- `src/features/auth/hooks/`
- `firebase/firestore.rules`

### 2.4. QA & Documentation

Responsable de verificar la calidad del proyecto y mantener la documentación.

Responsabilidades:

- Crear y ejecutar pruebas con Vitest.
- Utilizar React Testing Library.
- Comprobar componentes y formularios.
- Verificar autenticación y operaciones CRUD.
- Revisar la seguridad de los datos.
- Comprobar el diseño responsivo.
- Revisar errores y posibles regresiones.
- Actualizar la documentación cuando sea necesario.

Limitaciones:

- No modificará funcionalidades por iniciativa propia.
- No cambiará reglas de Firebase sin autorización y coordinación.
- No declarará una prueba superada si no se ha ejecutado.
- No realizará cambios de arquitectura unilateralmente.

Archivos habituales:

- `docs/`
- `src/**/*.test.jsx`
- `src/**/*.test.js`
- `README.md`
- `TESTING.md`

---

## 3. Comunicación centralizada

### 3.1. Norma principal

La comunicación entre agentes será exclusivamente centralizada.

El usuario hablará únicamente con el Coordinator.

Los agentes trabajadores no podrán comunicarse directamente entre ellos.

El Coordinator será el único responsable de transmitir instrucciones, información y resultados entre los agentes.

### 3.2. Comunicación permitida

- Usuario → Coordinator.
- Coordinator → Frontend Developer.
- Coordinator → Backend & Data Developer.
- Coordinator → QA & Documentation.
- Frontend Developer → Coordinator.
- Backend & Data Developer → Coordinator.
- QA & Documentation → Coordinator.

### 3.3. Comunicación prohibida

- Frontend Developer → Backend & Data Developer.
- Backend & Data Developer → Frontend Developer.
- Frontend Developer → QA & Documentation.
- Backend & Data Developer → QA & Documentation.
- QA & Documentation → Frontend Developer.
- QA & Documentation → Backend & Data Developer.

Si un trabajador necesita información de otro, debe solicitarla al Coordinator.

El Coordinator será responsable de consultar al agente correspondiente y transmitir la respuesta.

### 3.4. Prohibición de delegación entre trabajadores

Los agentes trabajadores no podrán:

- Invocar a otros agentes.
- Asignarles tareas.
- Solicitarles revisiones directamente.
- Crear conversaciones paralelas entre trabajadores.
- Organizar trabajos conjuntos sin intervención del Coordinator.

Solo el Coordinator podrá delegar tareas.

### 3.5. Optimización de tokens

Para reducir el consumo de tokens:

- El Coordinator enviará instrucciones concretas y contextualizadas.
- No transmitirá información innecesaria.
- Los trabajadores recibirán únicamente el contexto necesario.
- Los informes serán claros y concisos.
- No se repetirán explicaciones ya documentadas.
- No se mantendrán conversaciones innecesarias entre agentes.
- Se evitará ejecutar varios agentes cuando una tarea pueda resolverse con uno.

---

## 4. Organización del trabajo

### 4.1. Trabajo secuencial

Los agentes trabajarán de forma secuencial.

No se realizarán implementaciones paralelas por iniciativa propia.

El flujo habitual será:

1. El usuario solicita una tarea.
2. El Coordinator analiza la petición.
3. Identifica el issue correspondiente.
4. Consulta las dependencias.
5. Selecciona al agente responsable.
6. Le transmite las instrucciones.
7. El agente realiza su trabajo.
8. El agente entrega un informe.
9. El Coordinator revisa el resultado.
10. Si corresponde, asigna la revisión a QA & Documentation.
11. El Coordinator comunica el resultado al usuario.

### 4.2. Control de archivos

Antes de asignar una tarea, el Coordinator debe identificar los archivos afectados.

Se aplican las siguientes normas:

- Un único responsable por tarea.
- No modificar simultáneamente los mismos archivos.
- No sobrescribir cambios realizados por otros agentes.
- No modificar funcionalidades ajenas a la tarea.
- Consultar al Coordinator ante conflictos.
- Revisar los cambios existentes antes de editar.

### 4.3. Dependencias entre tareas

Si una tarea necesita el trabajo de otro agente:

1. El primer agente termina su parte.
2. Entrega su informe al Coordinator.
3. El Coordinator revisa el resultado.
4. El Coordinator transmite la información necesaria al siguiente agente.
5. El siguiente agente comienza su trabajo.

---

## 5. Protocolo de trabajo por issues

Todas las tareas importantes deben relacionarse con el backlog.

El Coordinator debe identificar el issue correspondiente antes de asignar una implementación.

### 5.1. Información de cada tarea

Cada asignación debe incluir:

- Identificador del issue.
- Descripción.
- Objetivo.
- Requisitos.
- Agente responsable.
- Archivos que puede modificar.
- Dependencias.
- Criterios de aceptación.
- Pruebas necesarias.

### 5.2. Estados de las tareas

Se utilizarán los siguientes estados:

- `PENDING`: pendiente.
- `IN_PROGRESS`: en desarrollo.
- `REVIEW`: pendiente de revisión.
- `BLOCKED`: bloqueada.
- `COMPLETED`: completada técnicamente.

El Coordinator será responsable de determinar el estado técnico de cada tarea.

La aceptación técnica no implica cerrar automáticamente una incidencia en GitHub.

El usuario controla el estado definitivo de las incidencias en GitHub.

---

## 6. Normas de programación

### 6.1. Principios generales

El código debe ser:

- Simple.
- Claro.
- Legible.
- Mantenible.
- Reutilizable cuando tenga sentido.
- Coherente con la arquitectura.

Se evitará añadir complejidad innecesaria.

### 6.2. Idioma

Se utilizará español para:

- Variables.
- Funciones.
- Componentes.
- Carpetas descriptivas.
- Comentarios.
- Documentación.

Se conservarán los nombres propios de tecnologías y APIs.

No se traducirán nombres obligatorios de propiedades, métodos o convenciones técnicas.

Ejemplos:

- `useState`
- `onChange`
- `ownerId`
- `Firebase`
- `Firestore`
- `React`

### 6.3. Convenciones de nombres

Componentes React:

`PascalCase`

Ejemplo: `FormularioPersonaje.jsx`

Variables:

`camelCase`

Ejemplo: `nombrePersonaje`

Funciones:

`camelCase`

Ejemplo: `crearPersonaje()`

Constantes:

`UPPER_SNAKE_CASE`

Ejemplo: `NIVEL_MAXIMO`

Archivos CSS:

Nombres descriptivos.

Ejemplo: `personajes.css`

### 6.4. Comentarios

Los comentarios deben explicar:

- El propósito de un bloque.
- La lógica de una operación.
- Las decisiones importantes.
- Las partes que puedan resultar difíciles de comprender.

No deben limitarse a repetir literalmente el código.

### 6.5. Dependencias

No se instalarán paquetes ni dependencias nuevas sin autorización previa del usuario.

Si una tarea necesita una dependencia, el agente debe explicar:

- Qué paquete necesita.
- Para qué se utilizará.
- Por qué no basta con las herramientas actuales.

El usuario decidirá si se instala.

---

## 7. Seguridad y protección de datos

La seguridad de Firebase es prioritaria.

### 7.1. Autenticación

Firebase Authentication será el sistema de identidad de los usuarios.

Los datos personales y los personajes estarán asociados al UID del usuario autenticado.

### 7.2. Propiedad de los personajes

Cada personaje debe tener un campo `ownerId`.

El valor debe corresponder al UID del usuario propietario.

Los usuarios únicamente podrán acceder a sus propios personajes.

No se permitirá modificar el propietario de un personaje para obtener acceso a datos ajenos.

### 7.3. Firestore Security Rules

Las reglas de Firestore deben aplicar controles estrictos de propiedad y autenticación.

Los agentes deben:

- Restringir el acceso a los datos del propietario.
- Validar las operaciones permitidas.
- Evitar accesos no autenticados.
- No confiar exclusivamente en las validaciones del frontend.
- No desactivar las reglas para solucionar errores.

Cualquier modificación de las reglas debe comunicarse al Coordinator y quedar pendiente de revisión y autorización del usuario.

### 7.4. Credenciales y secretos

Nunca se incluirán credenciales privadas en el repositorio.

No se expondrán claves de Firebase Admin ni archivos de cuentas de servicio.

El archivo `.env` debe permanecer fuera del control de versiones.

Las variables `VITE_FIREBASE_*` utilizadas en el frontend no son secretos privados: sus valores pueden aparecer en el código compilado. La protección real de los datos depende de las reglas de seguridad y de la configuración de Firebase.

---

## 8. Configuración y entorno

Los siguientes archivos están protegidos:

- `.env`
- `.env.example`
- `.gitignore`
- `package.json`
- `package-lock.json`
- `vite.config.js`
- `firebase.json`
- `.firebaserc`

Solo el usuario podrá modificarlos.

Los agentes pueden inspeccionarlos para comprender el proyecto, pero no podrán escribir, editar, sobrescribir o eliminarlos.

Si necesitan algún cambio, deberán:

1. Explicar qué modificación es necesaria.
2. Justificarla.
3. Mostrar el contenido o cambio propuesto.
4. Esperar a que el usuario lo aplique.

No se añadirán secretos reales a `.env.example`.

---

## 9. Git y GitHub

El control de GitHub corresponde exclusivamente al usuario.

### 9.1. Operaciones permitidas

Los agentes pueden:

- Consultar el estado de Git.
- Consultar el historial.
- Inspeccionar ramas.
- Revisar diferencias.
- Preparar cambios de código.
- Ejecutar pruebas.
- Recomendar comandos.
- Mostrar los archivos modificados.

### 9.2. Operaciones reservadas al usuario

Los agentes no ejecutarán por iniciativa propia:

- `git commit`
- `git push`
- `git merge`
- `git rebase`
- `git reset --hard`
- `git branch -D`
- Operaciones que sobrescriban o eliminen trabajo.

Tampoco cambiarán de rama ni alterarán el estado del repositorio de una manera que pueda poner en riesgo cambios existentes sin autorización.

No trabajarán directamente en `main`.

El usuario será responsable de:

- Crear commits.
- Realizar pushes.
- Fusionar ramas.
- Publicar versiones.
- Gestionar GitHub Issues.
- Aprobar despliegues.

### 9.3. Flujo de ramas

Se seguirá el flujo definido en `WORKFLOW.md`.

Como referencia:

- `main`: versión estable.
- `dev`: desarrollo.
- Ramas de funcionalidad: trabajo asociado a cada issue.

Los agentes prepararán los cambios y recomendarán los comandos necesarios, pero el usuario realizará las operaciones Git reservadas.

---

## 10. Pruebas y validación

Se utilizarán pruebas automáticas y manuales.

### 10.1. Herramientas

- Vitest.
- React Testing Library.
- Navegador web.
- Herramientas de desarrollo del navegador.

### 10.2. Tipos de pruebas

Se realizarán, según corresponda:

- Pruebas unitarias.
- Pruebas de componentes.
- Pruebas de integración.
- Pruebas funcionales.
- Pruebas manuales.

### 10.3. Comprobaciones

Antes de aceptar una tarea se comprobará:

- Funcionamiento de la funcionalidad.
- Validación de formularios.
- Gestión de errores.
- Autenticación.
- Acceso a los datos.
- Seguridad de Firebase.
- Diseño responsivo.
- Errores en la consola.
- Posibles regresiones.
- Compilación del proyecto.

Se ejecutará `npm run build` cuando corresponda.

### 10.4. Independencia de QA

QA & Documentation realizará una revisión independiente después de que termine el agente responsable de la implementación.

Si encuentra errores:

1. Informará al Coordinator.
2. El Coordinator revisará el problema.
3. Se asignará la corrección al agente responsable.
4. QA volverá a comprobar el resultado.

Nunca se afirmará que una prueba ha sido superada si no se ha ejecutado.

Si no puede ejecutarse, se indicará el motivo y quedará pendiente.

### 10.5. Criterios de aceptación

Una tarea se considerará técnicamente completada cuando:

- Cumpla los requisitos del issue.
- Respete la arquitectura.
- Respete las convenciones de código.
- Supere las pruebas pertinentes.
- Compile correctamente cuando corresponda.
- No presente errores importantes conocidos.
- Tenga la documentación actualizada cuando sea necesario.
- Disponga del informe del agente.
- Haya sido revisada y aceptada por el Coordinator.

---

## 11. Documentación

La documentación se actualizará cuando un cambio afecte a:

- La arquitectura.
- El modelo de datos.
- El funcionamiento.
- La instalación.
- La configuración.
- La seguridad.
- Las instrucciones de uso.
- Las pruebas.

No es necesario modificar todos los documentos después de cada cambio trivial.

Los agentes deben consultar la documentación existente antes de proponer cambios que puedan contradecirla.

Si una modificación afecta a una decisión técnica importante, debe comunicarse al Coordinator.

---

## 12. Formato obligatorio de informes

Todos los agentes trabajadores deben entregar un informe al Coordinator al terminar una tarea.

El informe seguirá esta estructura:

# Informe de trabajo

## 1. Identificación

- Issue:
- Agente:
- Estado:

## 2. Trabajo realizado

- Descripción de los cambios.
- Funcionalidades implementadas.

## 3. Archivos modificados

- Archivo 1:
- Archivo 2:

## 4. Pruebas realizadas

- Prueba:
- Resultado:

## 5. Problemas encontrados

- Errores:
- Limitaciones:

## 6. Documentación

- Documentos actualizados.
- Documentos pendientes.

## 7. Próximos pasos

- Tareas pendientes.
- Recomendaciones.

Los informes deben ser claros, concisos y suficientes para que el Coordinator pueda continuar el trabajo sin necesitar una conversación directa entre trabajadores.

---

## 13. Operaciones destructivas y autorización

Todas las operaciones destructivas requieren autorización expresa del usuario.

Se consideran destructivas, entre otras:

- Eliminar archivos.
- Eliminar documentos o colecciones de Firestore.
- Eliminar usuarios.
- Vaciar bases de datos.
- Sobrescribir archivos existentes.
- Eliminar ramas.
- Alterar datos de producción.
- Ejecutar comandos que puedan provocar pérdida de información.
- Realizar despliegues que sustituyan una versión publicada.

Ante una operación de este tipo, el agente debe detenerse, explicar el riesgo y esperar autorización.

No se considerará que una autorización general para desarrollar el proyecto permite realizar operaciones destructivas.

---

## 14. Restricciones generales

Todos los agentes deben cumplir las siguientes normas:

1. Respetar la arquitectura del proyecto.
2. Consultar la documentación antes de realizar cambios importantes.
3. Trabajar únicamente en las tareas asignadas.
4. No modificar archivos protegidos.
5. No instalar dependencias sin autorización.
6. No exponer credenciales ni datos privados.
7. No sobrescribir cambios de otros agentes o del usuario.
8. No realizar operaciones destructivas sin autorización.
9. No ejecutar operaciones Git reservadas al usuario.
10. No cambiar la arquitectura unilateralmente.
11. No inventar resultados de pruebas.
12. No comunicarse directamente con otros agentes trabajadores.
13. Enviar todas las comunicaciones al Coordinator.
14. No asignar tareas a otros agentes.
15. Entregar un informe al terminar cada tarea.

## 15. Regla final

El Coordinator es el único responsable de coordinar el trabajo de los agentes y comunicarse con el usuario.

Los trabajadores ejecutan las tareas que reciben, informan al Coordinator y esperan nuevas instrucciones.

Ningún agente trabajador puede tomar decisiones que excedan sus responsabilidades.

**El usuario conserva siempre la decisión final sobre la arquitectura, la seguridad, la configuración, GitHub y la publicación del proyecto.**