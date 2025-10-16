/**
 * ControladorVista - Gestiona la interfaz gráfica y la interacción con el usuario
 * Encargado de crear tarjetas dinámicas y conectar con el GestorVideojuegos
 */
export class ControladorVista {
    constructor(gestorVideojuegos) {
        this.gestor = gestorVideojuegos; // Instancia del GestorVideojuegos
        this.contenedorJuegos = document.getElementById('contenedor_Juegos');
        this.formulario = document.getElementById('formulario_Agregar');
        this.mensajeError = document.getElementById('mensaje_error');
    }

    /**
     * Crea y muestra todas las tarjetas de videojuegos
     */
    mostrarVideojuegos() {
        try {
            this.contenedorJuegos.innerHTML = '';
            const videojuegos = this.gestor.obtenerLista();
            
            videojuegos.forEach(videojuego => {
                this.crearTarjetaVideojuego(videojuego);
            });
        } catch (error) {
            this.mostrarMensaje('Error al cargar los videojuegos: ' + error.message, 'error');
        }
    }

    /**
     * Crea una tarjeta individual para un videojuego
     * Objeto videojuego a mostrar
     */
    crearTarjetaVideojuego(videojuego) {
        const elemento = document.createElement('div');
        elemento.classList.add('elementosListaJuegos');
        elemento.setAttribute('data-id', videojuego.id);

        elemento.innerHTML = `
            <h2>${this.escapeHtml(videojuego.titulo)}</h2>
            <p><strong>Descripción:</strong> ${this.escapeHtml(videojuego.descripcion)}</p>
            <p><strong>Plataforma:</strong> ${this.escapeHtml(videojuego.plataforma)}</p>
            <div class="contenedor-botones">
                <button class="botonEditar" data-id="${videojuego.id}">Editar</button>
                <button class="botonEliminar" data-id="${videojuego.id}">Eliminar</button>
            </div>
        `;

        // Agregar event listeners a los botones
        const botonEditar = elemento.querySelector('.botonEditar');
        const botonEliminar = elemento.querySelector('.botonEliminar');

        botonEditar.addEventListener('click', () => this.editarVideojuego(videojuego.id));
        botonEliminar.addEventListener('click', () => this.eliminarVideojuego(videojuego.id));

        this.contenedorJuegos.appendChild(elemento);
    }

    /**
     * Maneja la edición de un videojuego
     *  ID del videojuego a editar
     */
    editarVideojuego(id) {
        try {
            const videojuego = this.gestor.obtenerPorId(id);
            
            // Llenar el formulario con los datos actuales
            document.querySelector('input[name="titulo"]').value = videojuego.titulo;
            document.querySelector('input[name="descripcion"]').value = videojuego.descripcion;
            document.querySelector('input[name="plataforma"]').value = videojuego.plataforma;

            // Cambiar el botón a "Actualizar"
            const botonAgregar = document.getElementById('boton_Agregar');
            botonAgregar.textContent = 'Actualizar';
            botonAgregar.dataset.editId = id;

            this.mostrarMensaje('Modo edición activado. Modifica los campos y haz clic en Actualizar.', 'info');
        } catch (error) {
            this.mostrarMensaje('Error al editar videojuego: ' + error.message, 'error');
        }
    }

    /**
     * Maneja la eliminación de un videojuego
     * ID del videojuego a eliminar
     */
    eliminarVideojuego(id) {
        try {
            if (confirm('¿Estás seguro de que quieres eliminar este videojuego?')) {
                this.gestor.eliminar(id);
                this.mostrarVideojuegos();
                this.mostrarMensaje('Videojuego eliminado correctamente', 'success');
            }
        } catch (error) {
            this.mostrarMensaje('Error al eliminar videojuego: ' + error.message, 'error');
        }
    }

    /**
     * Maneja el envío del formulario (agregar o actualizar)
     */
    manejarEnvioFormulario() {
        try {
            const titulo = document.querySelector('input[name="titulo"]').value.trim();
            const descripcion = document.querySelector('input[name="descripcion"]').value.trim();
            const plataforma = document.querySelector('input[name="plataforma"]').value.trim();
            const botonAgregar = document.getElementById('boton_Agregar');

            // Validar campos vacíos
            if (!titulo || !descripcion || !plataforma) {
                throw new Error('Todos los campos son obligatorios');
            }

            const datosVideojuego = { titulo, descripcion, plataforma };

            if (botonAgregar.dataset.editId) {
                // Modo actualización
                const id = parseInt(botonAgregar.dataset.editId);
                this.gestor.actualizar(id, datosVideojuego);
                botonAgregar.textContent = 'Agregar';
                delete botonAgregar.dataset.editId;
                this.mostrarMensaje('Videojuego actualizado correctamente', 'success');
            } else {
                // Modo agregar
                this.gestor.agregar(datosVideojuego);
                this.mostrarMensaje('Videojuego agregado correctamente', 'success');
            }

            this.mostrarVideojuegos();
            this.limpiarFormulario();
        } catch (error) {
            this.mostrarMensaje(error.message, 'error');
        }
    }

    /* Limpia el formulario después de una operación
     */
    limpiarFormulario() {
        this.formulario.reset();
    }

    /**
     * Muestra mensajes al usuario
    Texto del mensaje
     Tipo de mensaje (error, success, info)
     */
    mostrarMensaje(mensaje, tipo = 'info') {
        this.mensajeError.textContent = mensaje;
        this.mensajeError.hidden = false;
        this.mensajeError.className = `mensaje-${tipo}`;

        // Ocultar mensaje después de 5 segundos
        setTimeout(() => {
            this.mensajeError.hidden = true;
        }, 5000);
    }

    /**
    Escapa HTML para prevenir ataque del tipo XSS (inyeccion de codigo maligno)
    Texto a escapar
      Texto escapado
     */
    escapeHtml(texto) {
        const div = document.createElement('div');
        div.textContent = texto;
        return div.innerHTML;
    }
}