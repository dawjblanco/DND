# Manual de usuario de DND

## Requisitos

- Node.js `>=22.12.0`.
- npm `>=10`.

## Iniciar el proyecto localmente

1. Abre una terminal en la carpeta raíz del proyecto.
2. Instala las dependencias:

   ```bash
   npm ci
   ```

3. Inicia el servidor de desarrollo:

   ```bash
   npm run dev
   ```

4. Abre en el navegador la dirección local que muestra Vite en la terminal.
5. Para detener el servidor, vuelve a la terminal y pulsa `Ctrl+C`.

## Navegación y demostración

La aplicación utiliza navegación con rutas hash. Las páginas disponibles son:

- **Inicio (`#/`)**: página de bienvenida. Usa **Empezar aventura** o **Abrir tu cuaderno** para ir al panel. **Saltar al contenido** mueve el foco al contenido principal.
- **Panel (`#/dashboard`)**: muestra las fichas demo disponibles y el acceso para crear otra. Las fichas iniciales son ejemplos ficticios.
- **Crear personaje (`#/personajes/crear`)**: desde el panel, pulsa **Crear personaje demo**. Completa el nombre, elige una raza y una clase, y revisa las seis puntuaciones de atributos, que deben estar entre 3 y 20. El formulario muestra valores derivados de los atributos y la clase. Al guardar, se abre la ficha del personaje creado.
- **Ficha demo (`#/ficha/demo`)**: muestra una ficha de ejemplo ficticia (Liora Hojaclara). Para abrirla directamente, añade `#/ficha/demo` a la dirección local que muestra Vite. Esta ficha de muestra es distinta de las fichas que se crean desde el formulario.
- **Ver una ficha creada**: en el panel, pulsa **Ver ficha** en la tarjeta correspondiente.
- **Editar una ficha demo**: en el panel, pulsa **Editar**, cambia los datos y elige **Guardar cambios demo**.
- **Eliminar una ficha demo**: en el panel, pulsa **Eliminar** junto a la ficha y confirma la acción en el diálogo. La ficha también ofrece acciones de edición y eliminación.

Los enlaces **Inicio**, **Mis personajes**, el botón de volver y los enlaces para saltar al contenido permiten regresar o moverse por las secciones.

## Aviso sobre los datos

La aplicación actual es una demostración: no requiere iniciar sesión y no está conectada a Firebase/Firestore. Las fichas y los cambios se guardan únicamente en memoria mientras la aplicación está abierta. No se usa almacenamiento local. Al recargar, se descartan los cambios y vuelve a aparecer el conjunto inicial de fichas demo. No introduzcas datos personales que necesites conservar.
