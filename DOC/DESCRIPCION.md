# DND – Plataforma de gestión de personajes de rol

**Proyecto individual – Framework**  
**Desarrollador:** Javier Blanco García  
**Ciclo formativo:** Desarrollo de Aplicaciones Web (DAW)

---

# 1. Introducción

DND es un proyecto de desarrollo web que consiste en crear una plataforma digital orientada a los juegos de rol de mesa, tomando como referencia inicial el universo de Dungeons & Dragons (D&D).

La aplicación permitirá a los usuarios crear, consultar, modificar y eliminar sus propios personajes de rol, gestionando sus características, atributos, razas, clases, habilidades y otros elementos necesarios para su desarrollo dentro de una partida.

El objetivo es desarrollar una aplicación web moderna, intuitiva y responsive, utilizando ReactJS y Bootstrap para el frontend, Firebase como servicio de backend y almacenamiento de datos, y una API externa especializada en Dungeons & Dragons para obtener información sobre las reglas y los elementos del juego.

Aunque la primera versión estará centrada exclusivamente en la gestión de personajes, el proyecto se plantea con una arquitectura escalable que permita incorporar nuevas funcionalidades en el futuro.

# 2. Justificación del proyecto

Los juegos de rol de mesa requieren gestionar una cantidad considerable de información: personajes, atributos, habilidades, equipamiento, conjuros, reglas y progresión.

Esta información suele estar repartida entre hojas de personaje, documentos y manuales. DND pretende centralizar parte de esa gestión en una aplicación web, facilitando la creación y administración de personajes.

El proyecto también permite poner en práctica diferentes tecnologías y conocimientos adquiridos durante el ciclo de Desarrollo de Aplicaciones Web, especialmente:

- Desarrollo de interfaces con ReactJS.
- Diseño responsive con Bootstrap.
- Gestión de rutas y navegación.
- Consumo de APIs externas.
- Autenticación de usuarios.
- Almacenamiento de información en bases de datos NoSQL.
- Control de versiones mediante Git y GitHub.
- Automatización del despliegue.
- Desarrollo asistido por inteligencia artificial mediante agentes personalizados de GitHub Copilot en Visual Studio Code.

# 3. Objetivos

## 3.1. Objetivo general

Desarrollar una aplicación web que permita a los usuarios gestionar sus personajes de Dungeons & Dragons desde una interfaz sencilla, organizada y accesible.

## 3.2. Objetivos específicos

1. Crear una interfaz moderna y adaptable a diferentes dispositivos.
2. Permitir el registro e inicio de sesión de usuarios.
3. Gestionar los datos de los usuarios mediante Firebase Authentication.
4. Almacenar los personajes en Cloud Firestore.
5. Consultar información del juego mediante la API de D&D 5e.
6. Implementar operaciones CRUD para los personajes.
7. Organizar el desarrollo mediante GitHub Issues, ramas y Pull Requests.
8. Automatizar la publicación de la aplicación mediante GitHub Actions.
9. Utilizar agentes de GitHub Copilot para apoyar las diferentes fases del desarrollo.
10. Documentar la arquitectura, las decisiones técnicas y el proceso de desarrollo.

# 4. Alcance del proyecto

El proyecto se desarrollará de forma progresiva. Para la entrega académica se establecerá una primera versión funcional, evitando incorporar demasiadas funcionalidades que puedan dificultar su finalización.

## 4.1. Funcionalidades de la primera versión (V1.0)

La primera versión estará centrada en la gestión de personajes.

**Usuarios y autenticación**
- Registro de nuevos usuarios.
- Inicio de sesión.
- Cierre de sesión.
- Protección de las páginas privadas.
- Asociación de los personajes a su propietario.

**Gestión de personajes**
- Crear personajes.
- Consultar los personajes guardados.
- Visualizar la ficha de un personaje.
- Modificar personajes existentes.
- Eliminar personajes.
- Asignar nombre, raza, clase y nivel.
- Gestionar los seis atributos principales.
- Almacenar habilidades, competencias, equipo y conjuros.
- Calcular determinados valores derivados del personaje.

**Integración con D&D**
- Consultar clases disponibles.
- Consultar razas disponibles.
- Obtener información de habilidades.
- Consultar equipamiento y conjuros disponibles en la API.
- Utilizar los datos obtenidos para facilitar la creación de personajes.

**Interfaz**
- Página de inicio.
- Registro e inicio de sesión.
- Panel principal del usuario.
- Listado de personajes.
- Formularios de creación y edición.
- Ficha individual del personaje.
- Diseño responsive.

## 4.2. Funcionalidades que quedan fuera de la primera versión

Para mantener un alcance realista, inicialmente no se desarrollarán:

- Creación y edición de mapas.
- Gestión de campañas completas.
- Partidas multijugador en tiempo real.
- Chat entre usuarios.
- Comunidad y publicación de personajes.
- Gestión avanzada de inventarios.
- Soporte completo para múltiples sistemas de rol.
- Implementación de todas las reglas oficiales de D&D.

Estas funcionalidades podrán estudiarse e incorporarse en futuras versiones.

# 5. Tecnologías utilizadas

El proyecto utilizará las siguientes tecnologías:

| Tecnología | Utilización |
|---|---|
| HTML5 | Estructura de la aplicación |
| CSS3 | Estilos personalizados |
| JavaScript | Lógica de programación |
| ReactJS | Desarrollo de la interfaz |
| Bootstrap 5 | Diseño responsive y componentes visuales |
| Vite | Entorno de desarrollo y compilación |
| React Router | Navegación entre páginas |
| Firebase Authentication | Autenticación de usuarios |
| Cloud Firestore | Almacenamiento de personajes y datos |
| D&D 5e API | Consulta de información del juego |
| Git | Control de versiones |
| GitHub | Repositorio y organización del trabajo |
| GitHub Actions | Automatización del despliegue |
| GitHub Pages | Publicación de la aplicación |
| Vitest | Pruebas automatizadas |
| React Testing Library | Pruebas de componentes |
| GitHub Copilot en Visual Studio Code | Entorno de trabajo con agentes de IA |

## 5.1. Frontend

La parte visual se desarrollará utilizando ReactJS y JavaScript.

React permitirá dividir la aplicación en componentes reutilizables, facilitando el mantenimiento y la ampliación de las funcionalidades.

Bootstrap 5 se utilizará para construir la interfaz, organizar los elementos y conseguir que la aplicación se adapte a diferentes tamaños de pantalla.

Vite será el encargado de proporcionar el entorno de desarrollo y generar la versión optimizada de producción.

React Router gestionará la navegación. Se utilizará HashRouter para facilitar el funcionamiento de las rutas al publicar la aplicación en GitHub Pages.

## 5.2. Backend y almacenamiento: Firebase

Firebase será el servicio utilizado para gestionar la parte de backend del proyecto.

Se utilizarán principalmente dos servicios:

**Firebase Authentication**

Permitirá gestionar las cuentas de usuario, incluyendo el registro, el inicio de sesión y el cierre de sesión.

**Cloud Firestore**

Será la base de datos NoSQL donde se almacenarán los personajes y la información asociada a cada usuario.

Cada personaje tendrá asociado el identificador del usuario propietario. De esta manera, se podrá controlar qué información puede consultar o modificar cada usuario.

Se configurarán reglas de seguridad de Firestore para impedir que un usuario pueda acceder o modificar los personajes privados de otro.

## 5.3. API externa: D&D 5e API

Se integrará la API pública D&D 5e API para consultar información relacionada con el juego.

Documentación oficial: https://docs.dnd5eapi.co/

Se tomará como referencia la API correspondiente a la edición 2014, basada en SRD 5.1.

Dirección base prevista:

`https://www.dnd5eapi.co/api/2014`

Se utilizará para consultar información como:

- Clases.
- Razas.
- Habilidades.
- Características.
- Equipamiento.
- Conjuros.
- Otros elementos disponibles en el contenido SRD.

La API se utilizará como fuente de consulta. Los personajes creados por los usuarios se almacenarán en Firestore, por lo que no dependerán de realizar una consulta a la API cada vez que se quiera visualizar una ficha.

Es importante señalar que la API ofrece contenido SRD y no incluye necesariamente todo el contenido de los manuales oficiales de Dungeons & Dragons.

# 6. Arquitectura de la aplicación

Se utilizará una arquitectura organizada por funcionalidades y servicios, separando la interfaz visual de la lógica de acceso a datos.

La aplicación se dividirá principalmente en cuatro partes:

1. **Interfaz:** páginas y componentes React.
2. **Autenticación:** gestión de usuarios mediante Firebase Authentication.
3. **Datos:** almacenamiento y recuperación de personajes mediante Firestore.
4. **Servicios externos:** comunicación con la API de D&D.

## 6.1. Esquema general

```text
                    USUARIO
                       |
                       v
              APLICACIÓN REACT
                       |
             +---------+---------+
             |                   |
             v                   v
        FIREBASE AUTH        D&D 5e API
             |                   |
             v                   v
       Identificación       Datos del juego
             |
             v
       CLOUD FIRESTORE
             |
             v
       PERSONAJES GUARDADOS
```

GitHub Pages alojará la aplicación web. Firebase proporcionará los servicios de autenticación y almacenamiento, mientras que la API de D&D ofrecerá información externa.

No será necesario desarrollar un servidor propio tradicional para las funcionalidades previstas en esta primera versión.

## 6.2. Estructura de carpetas

La estructura inicial prevista será:

```text
DND/
│
├── public/
│   └── assets/
│
├── src/
│   ├── assets/
│   │   ├── images/
│   │   └── icons/
│   │
│   ├── components/
│   │   ├── common/
│   │   ├── layout/
│   │   └── forms/
│   │
│   ├── pages/
│   │   ├── Home/
│   │   ├── Login/
│   │   ├── Register/
│   │   ├── Dashboard/
│   │   └── Characters/
│   │
│   ├── features/
│   │   ├── auth/
│   │   └── characters/
│   │
│   ├── services/
│   │   ├── firebase/
│   │   │   ├── config.js
│   │   │   ├── authService.js
│   │   │   └── characterService.js
│   │   │
│   │   └── dnd/
│   │       ├── api.js
│   │       └── dndService.js
│   │
│   ├── context/
│   │   └── AuthContext.jsx
│   │
│   ├── hooks/
│   │
│   ├── routes/
│   │   └── AppRouter.jsx
│   │
│   ├── styles/
│   │   └── custom.css
│   │
│   ├── App.jsx
│   └── main.jsx
│
├── docs/
│   ├── DESCRIPCION.md
│   ├── BACKLOG.md
│   ├── ARCHITECTURE.md
│   ├── DATABASE.md
│   ├── WORKFLOW.md
│   └── AGENTS.md
│
├── .github/
│   └── workflows/
│       └── deploy.yml
│
├── .env.example
├── .gitignore
├── AGENTS.md
├── index.html
├── package.json
└── vite.config.js
```

Esta estructura podrá adaptarse durante el desarrollo, pero se intentará mantener la separación entre componentes, páginas, funcionalidades y servicios.

# 7. Modelo de datos inicial

Se utilizará Cloud Firestore como base de datos NoSQL.

Se plantea una organización mediante colecciones y documentos.

## 7.1. Usuarios

Colección: `users`

Cada documento representará a un usuario registrado.

Datos principales:

- username
- email
- avatar
- createdAt

El identificador del usuario estará relacionado con el UID proporcionado por Firebase Authentication.

## 7.2. Personajes

Colección: `characters`

Cada documento representará un personaje creado por un usuario.

Datos principales:

- ownerId
- name
- description
- system
- edition
- race
- subrace
- characterClass
- subclass
- level
- experience
- attributes
- hitPoints
- skills
- proficiencies
- equipment
- spells
- visibility
- createdAt
- updatedAt

Los seis atributos principales serán:

- Fuerza.
- Destreza.
- Constitución.
- Inteligencia.
- Sabiduría.
- Carisma.

El modelo se mantendrá preparado para poder añadir nuevos campos y sistemas de rol en el futuro.

# 8. Organización del desarrollo con GitHub

El proyecto se gestionará mediante Git y GitHub.

Se utilizará un sistema de ramas para separar el desarrollo de la versión estable.

## 8.1. Ramas principales

**main**

Contendrá la versión estable del proyecto. Solo se incorporarán cambios revisados y preparados para su publicación.

**dev**

Será la rama principal de desarrollo. Aquí se integrarán las nuevas funcionalidades antes de pasar a la versión estable.

**Ramas temporales**

Se crearán ramas específicas para cada funcionalidad o corrección.

Ejemplos:

- feature/registro-usuarios
- feature/crear-personaje
- feature/integracion-api
- feature/dashboard
- fix/error-autenticacion

## 8.2. Flujo de trabajo

El proceso habitual será:

1. Crear una Issue en GitHub.
2. Crear una rama desde `dev`.
3. Desarrollar la funcionalidad correspondiente.
4. Realizar commits pequeños y descriptivos.
5. Probar los cambios.
6. Crear un Pull Request hacia `dev`.
7. Revisar e integrar los cambios.
8. Cuando la versión esté preparada, crear un Pull Request de `dev` hacia `main`.
9. Publicar automáticamente la aplicación mediante GitHub Actions.

Se utilizarán etiquetas para clasificar las tareas, por ejemplo:

`frontend`, `firebase`, `api`, `characters`, `testing`, `documentation`, `deployment` y `bug`.

# 9. Planificación mediante GitHub Issues

El proyecto contará con un backlog de 60 tareas, organizadas en ocho épicas.

Cada tarea tendrá un identificador, una descripción, una prioridad y unos criterios de aceptación.

Las ocho épicas serán:

| Épica | Contenido |
|---|---|
| EP-01 | Configuración y entorno |
| EP-02 | Diseño e interfaz |
| EP-03 | Integración con la API |
| EP-04 | Firebase y autenticación |
| EP-05 | Gestión de personajes |
| EP-06 | Pruebas y calidad |
| EP-07 | GitHub y despliegue |
| EP-08 | Agentes de Copilot y documentación |

Las prioridades se organizarán de la siguiente manera:

- P0: imprescindible para la entrega.
- P1: importante para completar la aplicación.
- P2: funcionalidad complementaria.
- P3: mejora futura.

El backlog completo estará documentado en `BACKLOG.md` y se trasladará a GitHub Issues para realizar el seguimiento real del desarrollo.

# 10. Utilización de inteligencia artificial: GitHub Copilot

Para apoyar el desarrollo se utilizarán agentes personalizados de GitHub Copilot en Visual Studio Code, definidos en `.github/agents/`.

La intención no será delegar todo el proyecto a un único agente, sino dividir el trabajo en tareas concretas y especializadas.

Se plantean los siguientes agentes:

| Agente | Responsabilidad |
|---|---|
| Coordinator | Planificar y coordinar el trabajo |
| Frontend | Desarrollar componentes y páginas React |
| Firebase | Gestionar autenticación y Firestore |
| D&D Data | Integrar la API externa |
| QA | Revisar código y realizar pruebas |
| Documentation | Mantener la documentación |

## 10.1. Organización de los agentes

Cada agente tendrá instrucciones y responsabilidades definidas mediante archivos `AGENTS.md`.

Se establecerán unas normas comunes:

- Consultar la documentación antes de modificar el proyecto.
- Trabajar únicamente en las tareas asignadas.
- Evitar modificar funcionalidades ajenas.
- No instalar dependencias sin justificar su necesidad.
- Ejecutar las pruebas correspondientes.
- Documentar los cambios realizados.
- Revisar la seguridad cuando se modifique Firebase.
- No realizar integraciones directamente en `main` sin revisión.

El desarrollador seguirá siendo responsable de revisar el código generado, comprobar su funcionamiento y tomar las decisiones técnicas.

# 11. Pruebas y calidad

Se utilizarán Vitest y React Testing Library para comprobar el funcionamiento de la aplicación.

Se realizarán pruebas sobre:

- Componentes de React.
- Formularios de registro e inicio de sesión.
- Validación de datos.
- Creación y edición de personajes.
- Servicios de comunicación con Firebase.
- Servicios de consulta de la API.
- Comportamiento de las rutas privadas.

También se comprobará manualmente el funcionamiento responsive en diferentes tamaños de pantalla.

Las reglas de seguridad de Firestore se probarán para verificar que cada usuario únicamente puede gestionar sus propios personajes.

# 12. Despliegue de la aplicación

La aplicación se publicará utilizando GitHub Pages.

Para automatizar el proceso se configurará GitHub Actions.

El flujo previsto será:

1. Se integran los cambios en `main`.
2. GitHub Actions ejecuta el proceso de compilación.
3. Vite genera los archivos de producción en la carpeta `dist`.
4. GitHub Pages publica el resultado.
5. La aplicación queda disponible mediante una dirección pública.

Firebase seguirá proporcionando los servicios de autenticación y base de datos, independientemente de dónde esté alojado el frontend.

# 13. Seguridad y configuración

Se utilizarán variables de entorno para organizar la configuración de Firebase.

El archivo `.env` contendrá los valores de configuración necesarios para el entorno de desarrollo y no se subirá al repositorio.

Se incluirá un archivo `.env.example` para indicar qué variables necesita la aplicación.

Las credenciales administrativas de Firebase nunca se incluirán en el frontend ni en el repositorio.

La seguridad de los datos dependerá principalmente de Firebase Authentication y de las reglas de seguridad de Cloud Firestore.

# 14. Plan de desarrollo por versiones

El desarrollo se organizará en varias versiones progresivas.

| Versión | Objetivo |
|---|---|
| V0.1 | Preparar el entorno, repositorio y estructura |
| V0.2 | Crear la interfaz inicial e integrar la API |
| V0.3 | Incorporar Firebase y autenticación |
| V0.4 | Implementar el CRUD de personajes |
| V0.5 | Añadir pruebas y corregir errores |
| V0.6 | Configurar el despliegue |
| V1.0 | Entrega académica funcional y documentada |

Cada versión tendrá sus propias tareas e Issues asociadas.

# 15. Posibles ampliaciones futuras

Una vez completada la primera versión, el proyecto podrá evolucionar hacia una plataforma más completa para juegos de rol de mesa.

Algunas posibles ampliaciones son:

**Gestión de campañas**
- Crear campañas.
- Administrar sesiones.
- Organizar participantes.
- Guardar información de las partidas.

**Mapas**
- Crear mapas.
- Añadir localizaciones.
- Incorporar marcadores.
- Gestionar mapas de campañas.

**Comunidad**
- Compartir personajes.
- Consultar personajes de otros usuarios.
- Crear perfiles públicos.
- Compartir recursos.

**Compatibilidad con otros sistemas**
- Añadir nuevos sistemas de rol.
- Incorporar distintas ediciones de D&D.
- Crear modelos de personajes adaptables a diferentes reglas.

Estas ampliaciones forman parte de la visión a largo plazo, pero no son necesarias para completar la V1.0.

# 16. Documentación del proyecto

La documentación se organizará mediante archivos Markdown dentro de la carpeta `docs/`.

Los documentos principales serán:

| Documento | Contenido |
|---|---|
| README.md | Presentación y puesta en marcha |
| DESCRIPCION.md | Explicación general del proyecto |
| BACKLOG.md | Planificación de las 60 tareas |
| ARCHITECTURE.md | Arquitectura y estructura |
| DATABASE.md | Modelo de datos de Firestore |
| WORKFLOW.md | Organización de Git y GitHub |
| AGENTS.md | Normas y configuración de agentes |
| TESTING.md | Pruebas realizadas y resultados |

También se mantendrá documentación sobre los problemas encontrados, las decisiones tomadas y las soluciones aplicadas.

# 17. Conclusión

DND pretende ser una aplicación web que facilite la gestión de personajes de juegos de rol, utilizando tecnologías actuales del desarrollo web.

La primera versión se centrará en ofrecer un sistema funcional de registro de usuarios y gestión de personajes de Dungeons & Dragons, integrando una API externa y Firebase para almacenar la información.

El proyecto se desarrollará de manera organizada, utilizando GitHub para gestionar las tareas y versiones, y agentes de Copilot como apoyo durante el proceso.

> **Nota académica:** el enunciado original incluido en `DOC/enunciado_profesor.txt` menciona OpenCode. El proyecto ha elegido Copilot en VS Code; se debe confirmar con el docente que esta herramienta satisface el requisito.

La arquitectura propuesta permitirá ampliar progresivamente la aplicación, incorporando en el futuro nuevas funcionalidades como mapas, campañas, comunidad y compatibilidad con otros sistemas de rol.

De esta forma, el proyecto no solo busca cumplir los requisitos académicos de la asignatura Framework, sino también establecer una base técnica sólida sobre la que poder continuar desarrollando una plataforma de gestión de juegos de rol.