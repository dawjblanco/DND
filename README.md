# 🐉 DND – Plataforma de juegos de rol

## 📖 Descripción

**DND** es un proyecto desarrollado para la asignatura de Framework. Su objetivo principal es poner en práctica el desarrollo de aplicaciones web modernas utilizando **React**, así como experimentar con el uso de **agentes de inteligencia artificial** durante el proceso de desarrollo.

La temática del proyecto se centra en el mundo de los juegos de rol de mesa, especialmente en la creación y gestión de personajes, mapas y recursos utilizados durante las partidas.

La plataforma pretende ofrecer un espacio donde los usuarios puedan crear, personalizar, gestionar y compartir sus propias creaciones relacionadas con los juegos de rol.

## 🎯 Objetivos del proyecto

- Aprender y aplicar React en el desarrollo de una aplicación web.
- Experimentar con agentes de **GitHub Copilot en Visual Studio Code**.
- Aprender a trabajar con agentes de IA especializados en diferentes tareas.
- Diseñar una arquitectura modular y escalable.
- Implementar funcionalidades relacionadas con los juegos de rol de mesa.
- Desarrollar el proyecto mediante versiones funcionales e incrementales.
- Documentar el proceso de desarrollo y la intervención de los agentes de IA.

## ⚔️ Funcionalidades principales

El proyecto pretende incorporar progresivamente los siguientes módulos:

### 🧙 Creación de personajes
- Creación y personalización de personajes.
- Selección de razas, subrazas, clases y subclases.
- Gestión de atributos y habilidades.
- Fichas de personaje.

### 🗺️ Gestión y creación de mapas
- Creación de mapas personalizados.
- Sistema de mapas modulares.
- Almacenamiento y consulta de mapas.
- Posibilidad de compartir creaciones con otros usuarios.

### 🎒 Gestión de personajes
- Inventario y equipamiento.
- Gestión de armas y objetos.
- Experiencia (XP) y niveles.
- Habilidades, poderes y conjuros.

### 🌐 Comunidad
- Registro de usuarios.
- Publicación y consulta de personajes.
- Compartir mapas y creaciones.
- Explorar contenido de otros usuarios.

## 📚 Sistema de reglas

La primera versión estará basada en **Dungeons & Dragons 5.ª edición**.

No obstante, el proyecto se plantea con una arquitectura que permita ampliar en el futuro el soporte para otros sistemas de rol, ediciones y conjuntos de reglas.

Esta ampliación no forma parte del alcance inicial.

## 🛠️ Tecnologías

| Tecnología | Utilidad |
|---|---|
| React | Desarrollo de la interfaz |
| JavaScript | Lógica de la aplicación |
| HTML5 | Estructura |
| CSS3 | Diseño y estilos |
| Visual Studio Code y GitHub Copilot | Entorno de trabajo con agentes de IA |
| Agentes de IA | Asistencia en planificación, desarrollo y pruebas |
| Git / GitHub | Control de versiones y colaboración |

*Las tecnologías adicionales se definirán conforme avance el desarrollo.*

## 🤖 Desarrollo mediante agentes de IA

Uno de los objetivos principales de este proyecto es experimentar con el desarrollo asistido por agentes de inteligencia artificial.

Se utilizarán agentes personalizados de GitHub Copilot en Visual Studio Code, definidos en `.github/agents/`, para organizar tareas especializadas.

Se pretende experimentar con tareas como:

- Planificación y análisis de requisitos.
- Diseño de arquitectura.
- Desarrollo frontend.
- Desarrollo backend.
- Diseño y gestión de bases de datos.
- Generación y ejecución de pruebas.
- Revisión y documentación del código.

El desarrollo será supervisado y validado para comprender el código generado y evaluar las aportaciones de los agentes.

> **Nota académica:** el enunciado original de la asignatura menciona OpenCode. En este repositorio se ha elegido Copilot en VS Code; conviene confirmar con el docente que esta herramienta satisface ese requisito.

## Puesta en marcha

Requisitos: Node.js `>=22.12.0` y npm `>=10`.

```bash
npm ci
npm run dev
```

Comprobaciones disponibles:

```bash
npm run lint
npm test
npm run build
```

El proyecto incluye React, Vite, Bootstrap, React Router, ESLint, Vitest y React Testing Library. La aplicación actual es una demostración en memoria: no tiene autenticación ni persistencia activa con Firebase/Firestore. No se han añadido credenciales.

## Documentación

- [Manual de usuario](MANUAL_USUARIO.md)
- [Pruebas y limitaciones](TESTING.md)
- [Descripción y alcance](DOC/DESCRIPCION.md)
- [Arquitectura prevista y estado actual](DOC/ARCHITECTURE.md)
- [Diseño de datos previsto](DOC/DATABASE.md)
- [Flujo de trabajo planificado](DOC/WORKFLOW.md)
- [Backlog](DOC/BACKLOG.md)
- [Guion de presentación](DOC/PRESENTACION.md)

## 🚀 Desarrollo por versiones

El proyecto seguirá una metodología de desarrollo incremental.

Cada versión incorporará nuevas funcionalidades sobre una base funcional anterior.

| Versión | Objetivo |
|---|---|
| V0.1 | Estructura inicial y configuración del proyecto |
| V0.2 | Creación y gestión de personajes |
| V0.3 | Inventario, habilidades y progresión |
| V0.4 | Biblioteca y comunidad |
| V0.5 | Creador de mapas |
| V1.0 | Integración y versión funcional inicial |

*La planificación podrá modificarse según las necesidades y los resultados del desarrollo.*

## 📁 Documentación

La documentación del proyecto recogerá:

- Arquitectura y organización del código.
- Requisitos funcionales y no funcionales.
- Modelo de datos.
- Planificación de versiones.
- Configuración y utilización de agentes personalizados de Copilot.
- Organización y responsabilidades de los agentes.
- Problemas encontrados y soluciones aplicadas.
- Evaluación del proceso de desarrollo asistido por IA.

## 👨‍💻 Autor

Proyecto académico desarrollado para la asignatura de **Framework**.

**Autor:** Javier Blanco García

---

*Proyecto educativo y experimental. Su finalidad es el aprendizaje del desarrollo web moderno y la utilización de agentes de inteligencia artificial.*
