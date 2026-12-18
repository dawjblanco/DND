# ARCHITECTURE – Arquitectura de DND

**Proyecto:** DND – Plataforma de gestión de personajes de rol  
**Desarrollador:** Javier Blanco García  
**Asignatura:** Framework  
**Versión del documento:** 1.0  
**Estado:** Arquitectura inicial

---

> **Estado de implementación:** este documento combina decisiones técnicas previstas con el diseño objetivo. La aplicación ejecutable actual es una demo con `HashRouter`, páginas de inicio, panel y personajes, y datos CRUD en memoria. Firebase Authentication y Firestore no están activos; la interfaz del formulario usa opciones demo y no se presenta como integración en vivo con la API. Los diagramas y componentes de autenticación, persistencia y publicación que siguen son objetivos de arquitectura, no funcionalidades disponibles.

# 1. Introducción

Este documento describe la arquitectura técnica de DND, una aplicación web destinada a la creación y gestión de personajes de juegos de rol, tomando como referencia inicial Dungeons & Dragons 5.ª edición.

La arquitectura establece cómo se organizan los diferentes elementos de la aplicación, qué responsabilidades tiene cada tecnología y cómo se comunican entre sí.

El objetivo es mantener una estructura organizada, modular y escalable que facilite el desarrollo, mantenimiento y ampliación del proyecto.

La primera versión estará centrada en la gestión de personajes, por lo que la arquitectura se diseñará teniendo en cuenta las necesidades actuales, pero permitiendo incorporar nuevas funcionalidades en el futuro.

# 2. Objetivos de la arquitectura

Los principales objetivos son:

- Separar la interfaz visual de la lógica de negocio.
- Centralizar las comunicaciones con Firebase.
- Centralizar las consultas a la API de D&D.
- Evitar duplicar código.
- Facilitar la reutilización de componentes.
- Proteger los datos de los usuarios.
- Permitir que los agentes personalizados de Copilot trabajen sobre partes independientes.
- Facilitar la incorporación de nuevos sistemas de rol en futuras versiones.

# 3. Tecnologías y responsabilidades

La arquitectura objetivo está basada en una aplicación frontend desarrollada con React y servicios externos previstos para Firebase y D&D 5e API.

| Tecnología | Responsabilidad y estado |
|---|---|
| ReactJS | Construcción de la interfaz — activo |
| JavaScript | Lógica de programación — activo |
| Bootstrap 5 | Dependencia disponible; diseño con estilos propios |
| Vite | Desarrollo y compilación — activo |
| React Router | Navegación con `HashRouter` — activa |
| Firebase Authentication | Gestión de usuarios — prevista, no activa |
| Cloud Firestore | Almacenamiento — previsto, no activo |
| D&D 5e API | Servicio de consulta implementado; formulario demo, sin integración en vivo verificada |
| Vitest | Pruebas automatizadas — configurado |
| React Testing Library | Pruebas de componentes — configurado |
| GitHub Actions | Automatización indicada en el backlog; no equivale a despliegue |
| GitHub Pages | Publicación pendiente y reservada al usuario |

# 4. Arquitectura general

DND seguirá una arquitectura frontend modular que se comunicará con servicios externos.

No se prevé desarrollar un servidor backend propio para la primera versión. El diseño contempla Firebase para autenticación y almacenamiento y la API de D&D para datos del juego; esos servicios no están activos en la demo.

## 4.1. Diagrama general

```mermaid
flowchart TD
    U["Usuario"] --> APP["Aplicación React"]

    APP --> ROUTER["React Router"]
    ROUTER --> PAGES["Páginas y componentes"]

    PAGES --> AUTH["AuthContext"]
    PAGES --> CHAR["Funcionalidad de personajes"]

    AUTH --> FS["Firebase Authentication"]

    CHAR --> CS["Character Service"]
    CHAR --> DND["D&D Service"]

    CS --> DB["Cloud Firestore"]
    DND --> API["D&D 5e API"]

    APP --> GH["GitHub Pages"]
    GH --> USER["Aplicación publicada"]
```

## 4.2. Descripción de los componentes

**Usuario**

Persona que accede a la aplicación para registrarse, iniciar sesión y gestionar sus personajes.

**Aplicación React**

Contiene la interfaz y la lógica necesaria para mostrar las diferentes funcionalidades.

**React Router**

Controla la navegación entre las páginas públicas y privadas.

**AuthContext**

Mantiene el estado de autenticación y permite conocer qué usuario tiene la sesión iniciada.

**Firebase Authentication**

Se encarga de registrar usuarios, iniciar sesiones y gestionar la autenticación.

**Character Service**

Contiene las operaciones necesarias para guardar, consultar, modificar y eliminar personajes en Firestore.

**D&D Service**

Gestiona las consultas a la API externa y adapta los datos recibidos para utilizarlos en la aplicación.

**Cloud Firestore**

Almacena los personajes y los datos asociados a los usuarios.

**D&D 5e API**

Proporciona información de referencia sobre clases, razas, habilidades, equipamiento y conjuros disponibles en el contenido SRD.

# 5. Organización interna del frontend

El frontend estará organizado por responsabilidades para evitar que todos los componentes y funciones se encuentren mezclados.

Se utilizará una estructura basada en páginas, componentes, funcionalidades y servicios.

## 5.1. Páginas

Las páginas representan las diferentes vistas principales de la aplicación.

| Página | Responsabilidad |
|---|---|
| Home | Presentación de DND |
| Login | Inicio de sesión |
| Register | Registro de usuarios |
| Dashboard | Panel principal |
| Characters | Listado de personajes |
| CharacterForm | Creación y edición |
| CharacterDetail | Ficha individual |

Cada página utilizará componentes reutilizables para construir su interfaz.

## 5.2. Componentes

Los componentes serán elementos reutilizables de React.

Se organizarán en tres grupos:

**Common**

Componentes generales como botones, tarjetas, indicadores de carga y mensajes de error.

**Layout**

Elementos que estructuran la aplicación, como Header, Footer y contenedores principales.

**Forms**

Elementos relacionados con los formularios, como campos de entrada, selectores y controles de atributos.

## 5.3. Features

La carpeta `features` agrupará las funcionalidades principales.

Se comenzará con dos módulos:

- `auth`: autenticación y gestión de usuarios.
- `characters`: creación, consulta, edición y eliminación de personajes.

Cada funcionalidad podrá contener sus propios componentes, hooks y utilidades.

# 6. Arquitectura de servicios

Los servicios serán responsables de comunicarse con las plataformas externas.

Los componentes React no realizarán directamente las operaciones de acceso a datos. En su lugar, utilizarán funciones específicas de los servicios.

Esto permitirá mantener una separación clara entre la interfaz y el acceso a la información.

## 6.1. Servicio de Firebase

Ubicación:

`src/services/firebase/`

Archivos previstos:

| Archivo | Responsabilidad |
|---|---|
| config.js | Inicializar Firebase |
| authService.js | Operaciones de autenticación |
| characterService.js | Operaciones de personajes |

**config.js**

Contendrá la configuración e inicialización de Firebase utilizando variables de entorno.

**authService.js**

Contendrá funciones para:

- Registrar usuarios.
- Iniciar sesión.
- Cerrar sesión.
- Obtener el estado de autenticación.

**characterService.js**

Contendrá funciones para:

- Crear personajes.
- Obtener personajes del usuario.
- Obtener un personaje concreto.
- Actualizar personajes.
- Eliminar personajes.

## 6.2. Servicio de D&D API

Ubicación:

`src/services/dnd/`

Archivos previstos:

| Archivo | Responsabilidad |
|---|---|
| api.js | Configurar las consultas HTTP |
| dndService.js | Obtener y adaptar los datos del juego |

Se utilizará la API pública D&D 5e API.

Versión de referencia:

`https://www.dnd5eapi.co/api/2014`

Se consultará información sobre:

- Clases.
- Razas.
- Habilidades.
- Equipamiento.
- Conjuros.

Las consultas estarán centralizadas para evitar repetir peticiones y lógica de comunicación en diferentes componentes.

Los datos obtenidos se utilizarán para facilitar la creación de personajes. No se utilizará esta API como almacenamiento de los personajes creados por los usuarios.

### 6.2.1. Base y convenciones de la API

La API se consultará mediante la edición 2014, basada en SRD 5.1:

```text
https://www.dnd5eapi.co/api/2014
```

Todas las consultas documentadas utilizarán HTTP `GET`. La API pública no requiere autenticación para las operaciones de consulta previstas.

Las respuestas se recibirán en formato JSON. La respuesta de cada listado tendrá, normalmente, una estructura similar a:

```json
{
  "count": 12,
  "results": [
    {
      "index": "ejemplo",
      "name": "Ejemplo",
      "url": "/api/2014/ejemplo/ejemplo"
    }
  ]
}
```

`index` será el identificador estable que se utilizará para solicitar el detalle de un recurso. `name` será el nombre que podrá mostrarse en la interfaz y `url` será la ruta relativa correspondiente.

El contrato exacto de detalle puede variar según el tipo de recurso. En general, los objetos incluirán `index`, `name` y `url`, además de campos propios de la clase, raza, característica, habilidad, objeto o conjuro solicitado.

### 6.2.2. Endpoints de listado

| Uso | Endpoint completo | Ruta relativa | Finalidad en DND |
|---|---|---|---|
| Clases | `https://www.dnd5eapi.co/api/2014/classes` | `/api/2014/classes` | Obtener las clases disponibles para el formulario de personaje |
| Razas | `https://www.dnd5eapi.co/api/2014/races` | `/api/2014/races` | Obtener las razas disponibles para el formulario de personaje |
| Características | `https://www.dnd5eapi.co/api/2014/ability-scores` | `/api/2014/ability-scores` | Obtener las seis características principales |
| Habilidades | `https://www.dnd5eapi.co/api/2014/skills` | `/api/2014/skills` | Obtener las habilidades disponibles |
| Equipamiento | `https://www.dnd5eapi.co/api/2014/equipment` | `/api/2014/equipment` | Obtener objetos y categorías de equipamiento |
| Conjuros | `https://www.dnd5eapi.co/api/2014/spells` | `/api/2014/spells` | Obtener los conjuros disponibles |

Los listados devolverán recursos resumidos mediante `index`, `name` y `url`. Los listados no deberán utilizarse como sustituto de los detalles cuando se necesiten reglas o propiedades específicas.

Ejemplos de peticiones:

```text
GET https://www.dnd5eapi.co/api/2014/classes
GET https://www.dnd5eapi.co/api/2014/races
GET https://www.dnd5eapi.co/api/2014/ability-scores
GET https://www.dnd5eapi.co/api/2014/skills
GET https://www.dnd5eapi.co/api/2014/equipment
GET https://www.dnd5eapi.co/api/2014/spells
```

### 6.2.3. Patrón de detalle

Los recursos devueltos por los listados podrán consultarse mediante su `index`. El patrón general será:

```text
GET /api/2014/{recurso}/{index}
```

Debe combinarse con la URL base para obtener la dirección completa.

| Tipo de recurso | Patrón relativo | Ejemplo de detalle |
|---|---|---|
| Clase | `/api/2014/classes/{index}` | `/api/2014/classes/fighter` |
| Raza | `/api/2014/races/{index}` | `/api/2014/races/human` |
| Característica | `/api/2014/ability-scores/{index}` | `/api/2014/ability-scores/str` |
| Habilidad | `/api/2014/skills/{index}` | `/api/2014/skills/perception` |
| Equipamiento | `/api/2014/equipment/{index}` | `/api/2014/equipment/longsword` |
| Conjuro | `/api/2014/spells/{index}` | `/api/2014/spells/fireball` |

Ejemplos completos:

```text
GET https://www.dnd5eapi.co/api/2014/classes/fighter
GET https://www.dnd5eapi.co/api/2014/races/human
GET https://www.dnd5eapi.co/api/2014/ability-scores/str
GET https://www.dnd5eapi.co/api/2014/skills/perception
GET https://www.dnd5eapi.co/api/2014/equipment/longsword
GET https://www.dnd5eapi.co/api/2014/spells/fireball
```

Las rutas alternativas que pueda ofrecer la API para subrecursos no se consideran necesarias para la V1.0. Los detalles mínimos previstos para DND serán los asociados a cada uno de los seis recursos anteriores.

### 6.2.4. Uso previsto en DND

El servicio `dndService.js` será el único encargado de realizar y adaptar las consultas necesarias. Las páginas y componentes no deberán construir URLs ni procesar respuestas HTTP directamente.

El uso previsto será:

1. Consultar `/classes` y `/races` para mostrar las opciones iniciales del formulario.
2. Consultar el detalle `/classes/{index}` y `/races/{index}` cuando se necesiten datos adicionales de la selección.
3. Consultar `/ability-scores` para disponer de las características principales y `/skills` para las habilidades.
4. Consultar los detalles de habilidad mediante `/skills/{index}` si se requiere la descripción o el vínculo con una característica.
5. Consultar `/equipment` para las opciones de objetos y `/equipment/{index}` para sus propiedades.
6. Consultar `/spells` para mostrar conjuros disponibles y `/spells/{index}` para mostrar sus datos completos.
7. Adaptar únicamente los campos necesarios a las estructuras utilizadas por el formulario y por los personajes guardados.

La aplicación podrá conservar referencias mediante `index`, `name`, `url` y los campos que el modelo de personaje determine. Los nombres pueden utilizarse para presentación, pero `index` será la referencia que deberá emplearse al solicitar el detalle.

Los datos consultados no sustituirán el almacenamiento en Cloud Firestore. Los personajes guardados deberán conservar la información suficiente para mostrarse sin realizar una consulta externa imprescindible.

### 6.2.5. Respuestas y errores

El servicio deberá diferenciar al menos estos estados:

| Estado | Comportamiento previsto |
|---|---|
| Carga | Indicar que la petición está en curso y evitar acciones duplicadas |
| Éxito | Validar mínimamente la respuesta y adaptar los datos necesarios |
| Recurso no encontrado (`404`) | Informar que el recurso solicitado no está disponible |
| Error HTTP (`4xx` o `5xx`) | Mostrar un mensaje general sin exponer detalles técnicos |
| Error de red | Informar que no se pudo conectar con la API |
| Respuesta inválida | Tratar la respuesta como error si no tiene el formato esperado |

Los errores se gestionarán en el servicio o mediante un estado reutilizable, no mediante llamadas individuales en cada componente.

Los errores de la API no impedirán consultar ni editar personajes ya guardados en Firestore. Las llamadas externas serán independientes del almacenamiento de personajes.

# 7. Arquitectura de autenticación

La autenticación se realizará mediante Firebase Authentication.

El sistema permitirá identificar al usuario y controlar el acceso a las páginas privadas.

## 7.1. Flujo de autenticación

```mermaid
flowchart TD
    A["Usuario accede"] --> B["Página de Login"]
    B --> C["Introduce credenciales"]
    C --> D["Firebase Authentication"]
    D --> E{"¿Credenciales correctas?"}
    E -->|Sí| F["AuthContext actualiza usuario"]
    F --> G["Acceso al Dashboard"]
    E -->|No| H["Mostrar error"]
    H --> B
```

## 7.2. AuthContext

Se creará un contexto global mediante React Context API.

Archivo:

`src/context/AuthContext.jsx`

Su responsabilidad será mantener disponible el estado del usuario autenticado en toda la aplicación.

Permitirá:

- Conocer si existe una sesión iniciada.
- Obtener el usuario actual.
- Detectar cambios en el estado de autenticación.
- Facilitar la protección de rutas.

## 7.3. Rutas privadas

Las páginas que requieran autenticación estarán protegidas.

Ejemplos:

- Dashboard.
- Listado de personajes.
- Creación de personajes.
- Edición de personajes.
- Ficha individual.

Si un usuario no está autenticado e intenta acceder a una página privada, será redirigido a la página de inicio de sesión.

La protección de rutas en React mejora la navegación, pero la seguridad real de los datos estará garantizada mediante las reglas de Firestore.

# 8. Arquitectura de datos

La información se almacenará mediante Cloud Firestore.

Se utilizarán colecciones para organizar los documentos.

## 8.1. Colección users

Ruta:

`users/{uid}`

Contendrá información básica de cada usuario.

Campos previstos:

| Campo | Tipo | Descripción |
|---|---|---|
| username | String | Nombre de usuario |
| email | String | Correo electrónico |
| avatar | String | Imagen de perfil |
| createdAt | Timestamp | Fecha de creación |

El identificador del documento estará relacionado con el UID de Firebase Authentication.

## 8.2. Colección characters

Ruta:

`characters/{characterId}`

Cada documento representará un personaje.

Campos principales:

| Campo | Tipo | Descripción |
|---|---|---|
| ownerId | String | UID del propietario |
| name | String | Nombre del personaje |
| description | String | Descripción |
| system | String | Sistema de rol |
| edition | String | Edición utilizada |
| race | String | Raza |
| subrace | String | Subraza |
| characterClass | String | Clase |
| subclass | String | Subclase |
| level | Number | Nivel |
| experience | Number | Experiencia |
| attributes | Map | Atributos principales |
| hitPoints | Map | Puntos de golpe |
| skills | Array | Habilidades |
| proficiencies | Array | Competencias |
| equipment | Array | Equipamiento |
| spells | Array | Conjuros |
| visibility | String | Visibilidad del personaje |
| createdAt | Timestamp | Fecha de creación |
| updatedAt | Timestamp | Última modificación |

Los campos podrán evolucionar conforme se desarrollen las funcionalidades.

## 8.3. Relación entre usuarios y personajes

Un usuario podrá tener varios personajes, pero cada personaje tendrá un único propietario.

La relación se establecerá mediante el campo `ownerId`.

```mermaid
erDiagram
    USERS ||--o{ CHARACTERS : posee

    USERS {
        string uid
        string username
        string email
        timestamp createdAt
    }

    CHARACTERS {
        string characterId
        string ownerId
        string name
        string race
        string characterClass
        number level
        map attributes
    }
```

# 9. Seguridad

La seguridad será una parte importante de la arquitectura.

Se utilizarán los mecanismos de seguridad proporcionados por Firebase.

## 9.1. Autenticación

Firebase Authentication permitirá identificar a los usuarios registrados.

No se almacenarán contraseñas manualmente en Firestore.

## 9.2. Reglas de Firestore

Las reglas de seguridad deberán comprobar que el usuario autenticado coincide con el propietario del documento.

Como criterio general:

- Un usuario autenticado podrá consultar sus personajes.
- Un usuario solo podrá modificar sus propios personajes.
- Un usuario no podrá eliminar personajes de otras personas.
- Los usuarios no autenticados no podrán acceder a los datos privados.

La comprobación se realizará mediante el UID del usuario autenticado y el campo `ownerId` del personaje.

## 9.3. Variables de entorno

La configuración de Firebase se almacenará mediante variables de entorno.

Ejemplo de nombres:

```env
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
```

Se utilizará `.env.example` como plantilla.

El archivo `.env` real no se subirá a GitHub.

Es importante recordar que las variables `VITE_` se incorporan al frontend durante la compilación. No deben contener credenciales administrativas ni secretos privados. La protección de los datos dependerá de las reglas de seguridad de Firebase.

# 10. Comunicación entre los componentes

La comunicación seguirá un flujo organizado.

Por ejemplo, cuando un usuario cree un personaje:

1. El usuario abre el formulario de creación.
2. React muestra los campos del formulario.
3. El servicio D&D consulta las clases y razas disponibles.
4. El usuario introduce los datos del personaje.
5. React valida la información.
6. Se obtiene el UID del usuario autenticado.
7. Character Service envía los datos a Firestore.
8. Firestore almacena el documento.
9. La aplicación muestra una confirmación.
10. El listado de personajes se actualiza.

## 10.1. Diagrama de creación de personajes

```mermaid
sequenceDiagram
    actor U as Usuario
    participant R as React
    participant D as D&D Service
    participant F as Firebase
    participant DB as Firestore

    U->>R: Abre formulario
    R->>D: Solicita clases y razas
    D-->>R: Devuelve información
    R-->>U: Muestra formulario

    U->>R: Introduce datos
    R->>R: Valida información
    R->>F: Obtiene usuario autenticado
    R->>DB: Guarda personaje
    DB-->>R: Confirma operación
    R-->>U: Muestra confirmación
```

# 11. Despliegue

La publicación en GitHub Pages forma parte del diseño objetivo y permanece pendiente.

GitHub Actions se contempla para automatizar la compilación. La publicación no está habilitada y requiere autorización/configuración del usuario.

El proceso será:

1. El desarrollador trabaja en una rama de funcionalidad.
2. Integra los cambios en `dev` mediante Pull Request.
3. Cuando la versión esté preparada, crea un Pull Request hacia `main`.
4. Se revisan y aprueban los cambios.
5. Los cambios se integran en `main`.
6. GitHub Actions ejecuta el proceso de compilación.
7. Vite genera los archivos de producción.
8. GitHub Pages publicará la aplicación únicamente después de autorización y configuración; este paso no está activo.

Firebase y D&D API seguirán funcionando como servicios externos.

# 12. Estructura de carpetas definitiva prevista

La estructura técnica inicial será:

```text
DND/
│
├── public/
│   └── assets/
│
├── src/
│   ├── assets/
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
│   │   │   ├── components/
│   │   │   └── hooks/
│   │   │
│   │   └── characters/
│   │       ├── components/
│   │       ├── hooks/
│   │       └── utils/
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
├── index.html
├── package.json
└── vite.config.js
```

Esta estructura es una propuesta inicial, no un inventario del código presente. La documentación técnica está en `DOC/`; `README.md`, `AGENTS.md`, `MANUAL_USUARIO.md` y `TESTING.md` están en la raíz. Las carpetas y componentes de autenticación, funcionalidades y publicación son parte del diseño previsto.

# 13. Escalabilidad y futuras ampliaciones

Aunque la primera versión estará centrada en D&D 5e y la gestión de personajes, la arquitectura permitirá incorporar nuevas funcionalidades.

Se contemplan las siguientes ampliaciones:

**Nuevos sistemas de rol**

El modelo de personajes podrá evolucionar para incorporar otros sistemas y ediciones.

**Campañas**

Se podrán añadir colecciones para gestionar campañas, sesiones y participantes.

**Mapas**

Se podrán incorporar herramientas para crear y consultar mapas.

**Comunidad**

Se podrán añadir perfiles públicos y opciones para compartir personajes.

Estas funcionalidades no forman parte del alcance de la primera versión.

# 14. Organización de la arquitectura con agentes de Copilot

Los agentes personalizados de Copilot utilizarán este documento como referencia técnica.

Cada agente deberá respetar la separación de responsabilidades.

| Agente | Zona principal |
|---|---|
| Frontend | components, pages y features |
| Firebase | services/firebase y autenticación |
| D&D Data | services/dnd |
| QA | Pruebas y revisión |
| Documentation | Carpeta docs |
| Coordinator | Coordinación y revisión general |

Los agentes deberán:

- Consultar este documento antes de modificar la arquitectura.
- Mantener la organización de carpetas.
- Evitar llamadas directas a Firebase desde componentes visuales.
- Evitar duplicar servicios.
- Mantener separada la comunicación con la API externa.
- No modificar las reglas de seguridad sin revisar sus consecuencias.
- Documentar cualquier cambio importante de arquitectura.
- Solicitar revisión cuando una tarea implique modificar varias áreas del proyecto.

# 15. Decisiones técnicas y justificación

| Decisión | Justificación |
|---|---|
| ReactJS | Permite desarrollar interfaces mediante componentes reutilizables |
| Bootstrap 5 | Facilita el diseño responsive |
| Vite | Ofrece un entorno de desarrollo y compilación sencillo |
| React Router | Permite organizar la navegación |
| Firebase Authentication | Evita desarrollar un sistema de autenticación propio |
| Cloud Firestore | Permite almacenar datos de forma flexible |
| D&D 5e API | Proporciona información externa del juego |
| GitHub Pages | Permite publicar el frontend |
| GitHub Actions | Automatiza el despliegue |
| GitHub Copilot en VS Code | Facilita la colaboración con agentes especializados |

# 16. Conclusión

La arquitectura de DND se ha diseñado para conseguir una aplicación modular, organizada y preparada para evolucionar.

La separación entre interfaz, servicios y almacenamiento permitirá mantener el código de forma sencilla y facilitará el trabajo con agentes especializados.

La primera versión se centrará en la autenticación de usuarios y la gestión de personajes, utilizando Firebase para almacenar la información y D&D 5e API para consultar los datos del juego.

La estructura propuesta servirá como referencia durante el desarrollo y podrá evolucionar cuando aparezcan nuevas necesidades.