# DATABASE – Diseño de la base de datos DND

**Proyecto:** DND – Plataforma de gestión de personajes de rol  
**Desarrollador:** Javier Blanco García  
**Asignatura:** Framework  
**Base de datos:** Firebase Cloud Firestore  
**Versión del documento:** 1.0  
**Estado:** Diseño inicial

---

> **Estado de implementación:** este documento describe el modelo y las reglas previstos; no representa una base de datos conectada o desplegada. La demostración actual no tiene autenticación ni persistencia activa en Firestore. No se deben tratar los ejemplos de esquema o reglas de este documento como configuración en producción.

# 1. Introducción

Este documento define el diseño de la base de datos de DND.

La aplicación utilizará Firebase Cloud Firestore como sistema de almacenamiento. Se trata de una base de datos NoSQL orientada a documentos que permite almacenar información estructurada en colecciones y documentos.

La base de datos tendrá como objetivo almacenar los usuarios registrados y los personajes creados por ellos.

También se establecerán las relaciones entre los datos, los tipos de campos, las reglas de seguridad y las operaciones principales que realizará la aplicación.

El diseño estará centrado en la primera versión del proyecto, que tendrá como funcionalidad principal la gestión de personajes de Dungeons & Dragons.

# 2. Tecnología utilizada

Se utilizará **Cloud Firestore**, un servicio de base de datos NoSQL proporcionado por Firebase.

A diferencia de una base de datos relacional tradicional, Firestore organiza la información mediante:

- Colecciones.
- Documentos.
- Campos.
- Subcolecciones.

La estructura permitirá almacenar los personajes de cada usuario sin necesidad de crear tablas relacionales tradicionales.

## 2.1. Justificación

Se ha elegido Firestore por los siguientes motivos:

- Integración directa con React mediante Firebase SDK.
- Compatibilidad con Firebase Authentication.
- Almacenamiento flexible de documentos.
- Escalabilidad.
- Reglas de seguridad integradas.
- Facilidad para consultar y actualizar información.
- No requiere desarrollar un servidor backend propio para las operaciones previstas.

# 3. Estructura general de la base de datos

La primera versión utilizará dos colecciones principales:

| Colección | Descripción |
|---|---|
| `users` | Almacena información básica de los usuarios |
| `characters` | Almacena los personajes creados |

Estructura general:

```text
DND - Firestore
│
├── users
│   └── {uid}
│       ├── username
│       ├── email
│       ├── avatar
│       └── createdAt
│
└── characters
    └── {characterId}
        ├── ownerId
        ├── name
        ├── description
        ├── system
        ├── edition
        ├── race
        ├── characterClass
        ├── level
        ├── experience
        ├── attributes
        ├── hitPoints
        ├── skills
        ├── equipment
        └── spells
```

Los identificadores de los documentos serán generados mediante Firebase o definidos según el UID de Authentication, dependiendo de la colección.

# 4. Colección users

**Ruta:** `users/{uid}`

Esta colección almacenará los datos básicos de cada usuario registrado.

El identificador del documento será el mismo UID que proporciona Firebase Authentication.

Esto permitirá relacionar directamente la cuenta de autenticación con su documento de usuario.

## 4.1. Campos

| Campo | Tipo | Obligatorio | Descripción |
|---|---|---|---|
| username | String | Sí | Nombre de usuario |
| email | String | Sí | Correo electrónico |
| avatar | String | No | URL de la imagen de perfil |
| createdAt | Timestamp | Sí | Fecha de creación |

## 4.2. Ejemplo de documento

```json
{
  "username": "Aventurero",
  "email": "usuario@example.com",
  "avatar": "",
  "createdAt": "Timestamp"
}
```

El valor `Timestamp` representa una fecha almacenada mediante el tipo de dato correspondiente de Firestore, no una cadena de texto literal.

## 4.3. Consideraciones

- El UID será proporcionado por Firebase Authentication.
- El documento se creará después del registro del usuario.
- El usuario podrá consultar y modificar sus datos permitidos.
- El correo electrónico deberá mantenerse coherente con la cuenta de autenticación.
- No se almacenarán contraseñas en esta colección.

# 5. Colección characters

**Ruta:** `characters/{characterId}`

Esta colección almacenará todos los personajes creados por los usuarios.

Cada documento representará un personaje individual.

El campo `ownerId` permitirá identificar al usuario propietario.

## 5.1. Campos generales

| Campo | Tipo | Obligatorio | Descripción |
|---|---|---|---|
| ownerId | String | Sí | UID del propietario |
| name | String | Sí | Nombre del personaje |
| description | String | No | Descripción del personaje |
| system | String | Sí | Sistema de rol |
| edition | String | Sí | Edición utilizada |
| race | String | Sí | Raza |
| subrace | String | No | Subraza |
| characterClass | String | Sí | Clase |
| subclass | String | No | Subclase |
| level | Number | Sí | Nivel del personaje |
| experience | Number | No | Puntos de experiencia |
| visibility | String | Sí | Visibilidad del personaje |
| createdAt | Timestamp | Sí | Fecha de creación |
| updatedAt | Timestamp | Sí | Fecha de última modificación |

## 5.2. Atributos principales

El campo `attributes` será un objeto que contendrá las seis características principales de D&D.

| Campo | Tipo | Descripción |
|---|---|---|
| strength | Number | Fuerza |
| dexterity | Number | Destreza |
| constitution | Number | Constitución |
| intelligence | Number | Inteligencia |
| wisdom | Number | Sabiduría |
| charisma | Number | Carisma |

Ejemplo:

```json
{
  "attributes": {
    "strength": 15,
    "dexterity": 12,
    "constitution": 14,
    "intelligence": 10,
    "wisdom": 13,
    "charisma": 8
  }
}
```

Los valores representarán las puntuaciones de características del personaje.

## 5.3. Puntos de golpe

El campo `hitPoints` almacenará información relacionada con la salud del personaje.

| Campo | Tipo | Descripción |
|---|---|---|
| current | Number | Puntos de golpe actuales |
| maximum | Number | Puntos de golpe máximos |
| temporary | Number | Puntos de golpe temporales |

Ejemplo:

```json
{
  "hitPoints": {
    "current": 18,
    "maximum": 24,
    "temporary": 0
  }
}
```

## 5.4. Habilidades

El campo `skills` almacenará las habilidades asociadas al personaje.

Se utilizará un array de objetos.

Cada elemento podrá contener:

| Campo | Tipo | Descripción |
|---|---|---|
| index | String | Identificador de la habilidad |
| name | String | Nombre de la habilidad |
| proficient | Boolean | Indica si tiene competencia |
| bonus | Number | Bonificador total |

Ejemplo:

```json
{
  "skills": [
    {
      "index": "perception",
      "name": "Percepción",
      "proficient": true,
      "bonus": 3
    },
    {
      "index": "stealth",
      "name": "Sigilo",
      "proficient": false,
      "bonus": 1
    }
  ]
}
```

## 5.5. Competencias

El campo `proficiencies` almacenará las competencias del personaje.

Se utilizará un array de elementos.

Cada elemento podrá contener:

- index: identificador.
- name: nombre de la competencia.
- type: categoría de la competencia.

Ejemplos de categorías:

- Armor.
- Weapons.
- Tools.
- Saving Throws.

Ejemplo:

```json
{
  "proficiencies": [
    {
      "index": "light-armor",
      "name": "Armadura ligera",
      "type": "armor"
    },
    {
      "index": "simple-weapons",
      "name": "Armas sencillas",
      "type": "weapon"
    }
  ]
}
```

## 5.6. Equipamiento

El campo `equipment` almacenará los objetos que posee el personaje.

Cada elemento podrá contener:

| Campo | Tipo | Descripción |
|---|---|---|
| index | String | Identificador del objeto |
| name | String | Nombre del objeto |
| quantity | Number | Cantidad |
| equipped | Boolean | Indica si está equipado |

Ejemplo:

```json
{
  "equipment": [
    {
      "index": "longsword",
      "name": "Espada larga",
      "quantity": 1,
      "equipped": true
    },
    {
      "index": "potion-of-healing",
      "name": "Poción de curación",
      "quantity": 2,
      "equipped": false
    }
  ]
}
```

## 5.7. Conjuros

El campo `spells` almacenará los conjuros conocidos o preparados por el personaje.

Cada elemento podrá contener:

| Campo | Tipo | Descripción |
|---|---|---|
| index | String | Identificador del conjuro |
| name | String | Nombre |
| level | Number | Nivel del conjuro |
| prepared | Boolean | Indica si está preparado |

Ejemplo:

```json
{
  "spells": [
    {
      "index": "fireball",
      "name": "Bola de fuego",
      "level": 3,
      "prepared": true
    },
    {
      "index": "magic-missile",
      "name": "Proyectil mágico",
      "level": 1,
      "prepared": true
    }
  ]
}
```

# 6. Ejemplo completo de personaje

El siguiente ejemplo representa cómo podría almacenarse un personaje en Firestore.

```json
{
  "ownerId": "UID_DEL_USUARIO",
  "name": "Arthas",
  "description": "Guerrero humano especializado en combate.",
  "system": "dnd",
  "edition": "2014",
  "race": "human",
  "subrace": "",
  "characterClass": "fighter",
  "subclass": "",
  "level": 3,
  "experience": 900,
  "attributes": {
    "strength": 16,
    "dexterity": 12,
    "constitution": 15,
    "intelligence": 10,
    "wisdom": 11,
    "charisma": 13
  },
  "hitPoints": {
    "current": 28,
    "maximum": 28,
    "temporary": 0
  },
  "skills": [],
  "proficiencies": [],
  "equipment": [],
  "spells": [],
  "visibility": "private",
  "createdAt": "Timestamp",
  "updatedAt": "Timestamp"
}
```

Los arrays vacíos representan información que todavía no se ha añadido.

Este modelo será la referencia inicial para implementar el formulario de creación y los servicios de Firestore.

# 7. Relación entre las colecciones

La relación entre usuarios y personajes será de uno a muchos.

Esto significa que:

- Un usuario puede tener varios personajes.
- Cada personaje pertenece a un único usuario.
- El propietario se identifica mediante `ownerId`.

Diagrama:

```mermaid
erDiagram
    USERS ||--o{ CHARACTERS : posee

    USERS {
        string uid
        string username
        string email
        string avatar
        timestamp createdAt
    }

    CHARACTERS {
        string characterId
        string ownerId
        string name
        string system
        string edition
        string race
        string characterClass
        number level
        number experience
        map attributes
        map hitPoints
        timestamp createdAt
        timestamp updatedAt
    }
```

No se duplicará toda la información del usuario dentro de cada personaje. Se almacenará únicamente el UID del propietario.

# 8. Reglas de validación de datos

Antes de guardar un personaje se comprobarán los datos principales.

| Campo | Validación |
|---|---|
| name | Obligatorio y no vacío |
| ownerId | Debe coincidir con el usuario autenticado |
| system | Debe ser un sistema admitido |
| edition | Debe corresponder a una edición admitida |
| race | Obligatorio |
| characterClass | Obligatorio |
| level | Número entero dentro del rango permitido |
| experience | Número igual o superior a cero |
| attributes | Debe contener las seis características |
| hitPoints | Los valores deben ser números válidos |
| visibility | Debe ser un valor permitido |

Para la primera versión se utilizará `private` como valor inicial de visibilidad.

La validación se realizará tanto en la interfaz como mediante las reglas de seguridad cuando sea posible.

La validación del frontend no sustituye a la seguridad de Firestore.

# 9. Seguridad de la base de datos

La base de datos utilizará Firebase Authentication y Firestore Security Rules.

El objetivo será garantizar que cada usuario pueda gestionar únicamente sus propios personajes.

## 9.1. Reglas generales

- Los usuarios no autenticados no podrán acceder a los datos privados.
- Un usuario solo podrá leer sus propios documentos.
- Un usuario solo podrá modificar sus propios documentos.
- Un usuario solo podrá eliminar sus propios personajes.
- El propietario no podrá modificarse para transferir el personaje a otra cuenta.
- Se comprobarán los campos obligatorios y los tipos de datos más importantes.

## 9.2. Ejemplo inicial de reglas

Las siguientes reglas son una base inicial que deberá probarse y endurecerse antes de publicar la aplicación.

```javascript
rules_version = '2';

service cloud.firestore {
  match /databases/{database}/documents {

    // Datos de usuario
    match /users/{userId} {

      allow read, create, update:
        if request.auth != null
        && request.auth.uid == userId;

      allow delete: if false;
    }

    // Personajes
    match /characters/{characterId} {

      allow read:
        if request.auth != null
        && resource.data.ownerId == request.auth.uid;

      allow create:
        if request.auth != null
        && request.resource.data.ownerId == request.auth.uid;

      allow update:
        if request.auth != null
        && resource.data.ownerId == request.auth.uid
        && request.resource.data.ownerId == resource.data.ownerId;

      allow delete:
        if request.auth != null
        && resource.data.ownerId == request.auth.uid;
    }
  }
}
```

Estas reglas permiten establecer la propiedad de los documentos, pero no sustituyen una validación completa del esquema. Antes de producción deberán añadirse comprobaciones de campos, tipos, rangos y cambios permitidos.

También se deberá decidir cómo gestionar la eliminación de cuentas y sus documentos asociados.

# 10. Operaciones de Firestore

Las operaciones de acceso a la base de datos se centralizarán en:

`src/services/firebase/characterService.js`

Se crearán funciones para realizar las operaciones CRUD.

| Operación | Función prevista | Descripción |
|---|---|---|
| Create | createCharacter() | Crear personaje |
| Read | getCharacters() | Obtener personajes del usuario |
| Read | getCharacterById() | Obtener un personaje concreto |
| Update | updateCharacter() | Modificar personaje |
| Delete | deleteCharacter() | Eliminar personaje |

## 10.1. Crear personaje

Se creará un documento en la colección `characters`.

El campo `ownerId` se establecerá con el UID del usuario autenticado.

## 10.2. Consultar personajes

Se consultarán los documentos cuyo `ownerId` coincida con el UID del usuario actual.

## 10.3. Consultar un personaje

Se buscará el documento mediante su identificador y se comprobará que pertenece al usuario autenticado.

## 10.4. Modificar personaje

Se actualizarán los campos permitidos sin modificar el propietario.

El campo `updatedAt` se actualizará en cada modificación.

## 10.5. Eliminar personaje

Se eliminará el documento correspondiente siempre que pertenezca al usuario autenticado.

# 11. Índices y consultas

Firestore utiliza índices para ejecutar consultas de forma eficiente.

Las consultas principales previstas serán:

- Obtener los personajes de un usuario.
- Obtener un personaje mediante su identificador.
- Ordenar personajes por fecha de creación.
- Filtrar personajes por sistema de rol.
- Filtrar personajes por clase o raza.

Inicialmente se intentará utilizar consultas sencillas.

Si Firestore necesita un índice compuesto para una consulta, se configurará siguiendo las indicaciones que proporcione Firebase.

# 12. Relación con la D&D API

La API de D&D no se utilizará como base de datos de los personajes.

Su función será proporcionar información externa para completar los formularios y mostrar datos del juego.

Por ejemplo:

1. El usuario abre el formulario.
2. La aplicación solicita las clases disponibles.
3. D&D Service consulta la API.
4. Se muestran las clases al usuario.
5. El usuario selecciona una clase.
6. La información necesaria se incorpora al personaje.
7. El personaje se guarda en Firestore.

Se recomienda almacenar los identificadores de referencia de la API junto con los nombres utilizados para mostrar los datos.

De esta manera, los personajes conservarán información suficiente para visualizarse aunque una consulta externa no esté disponible.

# 13. Escalabilidad y futuras colecciones

El modelo inicial está pensado para la V1.0, pero se podrá ampliar en futuras versiones.

Se contemplan las siguientes colecciones:

| Colección futura | Utilización |
|---|---|
| campaigns | Gestión de campañas |
| sessions | Sesiones de juego |
| maps | Mapas de campañas |
| groups | Grupos de jugadores |
| sharedCharacters | Personajes compartidos |

Estas colecciones no se crearán hasta que se desarrollen sus funcionalidades.

Se evitará añadir estructuras innecesarias antes de necesitarlas.

# 14. Organización con agentes de Copilot

El agente Backend & Data Developer utilizará este documento como referencia para implementar la base de datos.

Sus responsabilidades serán:

- Configurar Firebase.
- Implementar las operaciones de Firestore.
- Mantener los nombres de los campos.
- Respetar el modelo de datos.
- Implementar y revisar las reglas de seguridad.
- Evitar duplicar información innecesaria.
- Documentar los cambios realizados.

El agente de Frontend deberá utilizar los mismos nombres de campos y estructuras definidos en este documento.

Cualquier modificación del modelo deberá actualizarse también aquí.

# 15. Conclusión

La base de datos de DND estará organizada mediante dos colecciones principales: `users` y `characters`.

Este diseño permitirá gestionar las cuentas de los usuarios y almacenar sus personajes de forma independiente, manteniendo una relación clara mediante el UID de Firebase Authentication.

La estructura se ha planteado para cubrir las necesidades de la primera versión sin introducir complejidad innecesaria.

En futuras versiones podrá ampliarse para incorporar campañas, mapas, grupos y otras funcionalidades relacionadas con los juegos de rol.