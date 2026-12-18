# Guía de presentación y defensa de DND

**Proyecto:** DND – Plataforma de gestión de personajes de rol  
**Asignatura:** Framework  
**Duración sugerida:** 10–12 minutos  
**Estado:** Guion de presentación; describe la implementación comprobada, no todas las funcionalidades previstas.

## 1. Objetivo y alcance real

DND es un proyecto académico para aplicar React al desarrollo de una interfaz web de gestión de personajes de Dungeons & Dragons. La aplicación actual permite recorrer una demostración de creación, consulta, edición y eliminación de personajes. El CRUD de demostración se mantiene **solo en memoria**: al recargar la página se pierden los cambios y reaparecen los datos de ejemplo.

La integración de Firebase Authentication y Cloud Firestore no está configurada ni disponible en la aplicación. Por tanto, no hay registro o inicio de sesión real, persistencia de personajes ni aislamiento de datos por usuario en funcionamiento. El modelo Firestore y las reglas descritos en la documentación son diseño previsto, no una integración desplegada.

El proyecto incluye un servicio para consultar la D&D 5e API 2014, con gestión de errores. Sin embargo, las pruebas actuales no certifican consultas en vivo y el formulario de demostración utiliza opciones de ejemplo. La API complementa datos del juego; no almacena los personajes.

Fuera del alcance actual están la persistencia real, las cuentas, las campañas, los mapas, el juego multijugador y la publicación pública en GitHub Pages.

## 2. Arquitectura y tecnologías

- **React y JavaScript:** interfaz y comportamiento del cliente.
- **Vite:** servidor de desarrollo y compilación de producción.
- **Bootstrap 5 y estilos propios:** componentes y adaptación visual.
- **React Router:** navegación de la aplicación.
- **D&D 5e API 2014 (SRD 5.1):** fuente externa prevista para consultar clases, razas, habilidades y otros recursos. El código de servicio está separado de la interfaz.
- **Firebase Authentication y Cloud Firestore:** servicios previstos en la arquitectura, pero aún no configurados en la aplicación ejecutable.

No hay un backend propio. En el estado actual la demostración CRUD opera en el frontend y conserva datos solo durante la sesión de la página. La arquitectura documentada contempla servicios separados para Firebase y D&D, pero no se debe presentar el diagrama previsto como prueba de que Firebase está conectado.

## 3. Demostración recomendada

1. Abrir la aplicación local iniciada con `npm run dev`.
2. Recorrer Inicio y el panel.
3. Crear un personaje demo con nombre, raza, clase y atributos; mostrar validaciones y valores derivados.
4. Abrir su ficha y volver al panel.
5. Editar el personaje y después eliminarlo, confirmando la acción.
6. Si se desea explicar persistencia, recargar la página y mostrar que la información demo vuelve al estado inicial.
7. Reducir el ancho del navegador para enseñar la adaptación de la interfaz. No afirmar que existe una prueba automatizada de responsive: Vitest no prueba breakpoints ni tamaños de pantalla.

No introducir datos personales: no hay persistencia ni cuentas reales.

## 4. Metodología con agentes

El trabajo se organiza con tareas concretas, límites de alcance y responsabilidades descritas en `AGENTS.md`. Coordinator asigna y coordina; Frontend trabaja en interfaz y lógica cliente; Backend & Data aborda Firebase, datos y servicios; QA & Documentation comprueba y documenta. Las responsabilidades concretas se ajustan a cada tarea.

El agente recibe contexto y criterios de aceptación, consulta la documentación relacionada y comunica cambios, pruebas y bloqueos. QA distingue entre resultados ejecutados y pendientes; si detecta un defecto o una contradicción, lo comunica a Coordinator en lugar de ampliar unilateralmente el alcance. La decisión final, revisión e integración corresponden al desarrollador. El uso de agentes es asistencia supervisada: no elimina la necesidad de comprender y verificar lo entregado.

## 5. Resultados comprobables

Comprobaciones ejecutadas desde la raíz del proyecto:

| Comando | Resultado observado |
|---|---|
| `npm run lint` | Correcto; ESLint terminó con código de salida 0 y sin errores reportados. |
| `npm test` | Correcto; 4 archivos de pruebas y **28 pruebas superadas**. |
| `npm run build` | Correcto; Vite generó la compilación de producción en `dist/` (34 módulos transformados). |

Las 28 pruebas cubren navegación y demostración CRUD en memoria, validaciones y cálculos del formulario, tratamiento de errores del servicio D&D y el estado desactivado del servicio Firebase. No equivalen a pruebas de autenticación real, Firestore, reglas desplegadas, llamadas en vivo a la API, cobertura porcentual ni despliegue.

El diseño responsive figura como completado en el backlog (DND-013 y DND-045) y se puede enseñar cambiando el ancho de la ventana. No existe en la suite ejecutada una prueba de breakpoints ni se ha medido una matriz de dispositivos; presentar la comprobación como demostración visual, no como resultado de Vitest.

## 6. Riesgos y bloqueos que deben exponerse

- **Firebase pendiente:** Authentication y Firestore no están configurados. No ofrecer la aplicación como servicio de cuentas ni prometer que los personajes se guardan.
- **Reglas de seguridad pendientes:** las reglas de Firestore no están desplegadas ni verificadas. No se puede afirmar que exista aislamiento seguro por `ownerId`; tampoco se deben introducir datos reales.
- **Ramas:** el backlog registra que solo existe `main` local y que la creación de ramas remotas / `dev` está reservada al usuario. No presentar el flujo `main`–`dev` como ya operativo.
- **GitHub Pages:** Vite está configurado para la ruta de Pages y existe CI de compilación, pero la publicación está bloqueada/reservada al usuario y el CI no incluye Pages. No hay que afirmar que la aplicación esté publicada.
- **API:** las pruebas del servicio usan respuestas y errores controlados; el formulario actual usa opciones demo. La disponibilidad de la API externa no se demuestra con la suite local.
- **Responsive:** la interfaz está preparada para adaptarse, pero su verificación es visual; no hay una prueba automatizada específica de resoluciones.

## 7. Estructura sugerida para 10–12 minutos

| Tiempo | Contenido |
|---|---|
| 0:00–1:00 | Presentación del problema, objetivo académico y audiencia. |
| 1:00–2:15 | Alcance actual: gestor demo de personajes y límites frente a la visión futura. |
| 2:15–3:30 | Arquitectura: React/Vite, navegación, servicio API 2014 y papel previsto de Firebase. |
| 3:30–6:30 | Demostración de crear, consultar, editar y eliminar un personaje demo. |
| 6:30–7:15 | Responsive: reducir el viewport y explicar qué es observación visual frente a prueba automatizada. |
| 7:15–8:15 | Resultados: comandos lint, 28 pruebas y build; explicar brevemente qué cubren y qué no. |
| 8:15–9:15 | Metodología con agentes, revisión humana y división de responsabilidades. |
| 9:15–10:30 | Riesgos/bloqueos reales: Firebase/reglas, ramas y publicación Pages. |
| 10:30–12:00 | Mejoras siguientes y preguntas. Si se dispone de 10 minutos, abreviar arquitectura o metodología. |

## 8. Preguntas posibles y respuestas honestas

**¿Se guardan los personajes en una base de datos?**  
No. El CRUD mostrado es una demostración en memoria. Al recargar se pierden los cambios. Firestore está previsto, pero no está integrado ni configurado.

**¿Los usuarios pueden registrarse o iniciar sesión?**  
No en la versión actual. Firebase Authentication está pendiente.

**¿Los datos están protegidos por reglas de Firestore?**  
No se puede afirmar eso: las reglas no están desplegadas ni verificadas. Por eso no se deben cargar datos sensibles o personales.

**¿La API 2014 está conectada?**  
Existe un servicio de consulta con manejo de errores y pruebas aisladas, pero la suite no prueba acceso en vivo; el formulario demo usa opciones de ejemplo. No confundir la implementación del servicio con una integración visual completa.

**¿Qué significan las 28 pruebas?**  
Son 28 pruebas automatizadas superadas en cuatro archivos. Cubren la demo, validaciones y ciertos servicios/manejo de errores. No demuestran Firebase real, seguridad, disponibilidad externa, cobertura total ni responsive en dispositivos.

**¿Está publicado en Internet?**  
No se ha publicado en GitHub Pages. La configuración de Vite y el CI están, pero el despliegue está bloqueado/reservado al usuario y el flujo de CI actual no publica Pages.

**¿Qué falta para persistir datos con seguridad?**  
Configurar Authentication y Firestore, conectar las operaciones CRUD al servicio de datos, aplicar reglas que validen la identidad y el `ownerId`, y probar esas reglas antes de usar datos reales.

**¿Qué aportaron los agentes y quién responde por el resultado?**  
Ayudaron en tareas delimitadas según su especialidad. El desarrollador conserva la responsabilidad de revisar el código, entender los cambios, ejecutar comprobaciones y decidir qué se integra.

**¿Por qué se eligió el CRUD en memoria?**  
Permite demostrar y probar el flujo de interfaz sin presentar como terminada una integración Firebase que sigue bloqueada. Es una limitación explícita de la versión actual, no persistencia temporal fiable.

## 9. Documentación de referencia

- `README.md`: tecnologías y comandos de ejecución.
- `DOC/DESCRIPCION.md`: objetivos y alcance académico.
- `DOC/ARCHITECTURE.md`: arquitectura prevista y servicios.
- `DOC/DATABASE.md`: diseño previsto de Firestore y seguridad.
- `DOC/WORKFLOW.md` y `AGENTS.md`: flujo de trabajo y responsabilidades.
- `TESTING.md`: cobertura actual y limitaciones de las pruebas.
- `MANUAL_USUARIO.md`: recorrido de la demostración local.
