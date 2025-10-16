/**
 * Archivo principal - Inicializa la aplicación y conecta todos los módulos
 */
import { GestorVideojuegos } from './gestor_videojuegos.js';
import { ControladorVista } from './controlador_vista.js';

// Instancias globales
const gestorVideojuegos = new GestorVideojuegos();
const controladorVista = new ControladorVista(gestorVideojuegos);

/**
 * Inicializa la aplicación cargando datos y configurando event listeners
 */
async function inicializarAplicacion() {
    try {
        // Cargar datos desde el archivo JSON
        await cargarDatosIniciales();
        
        // Configurar event listeners
        configurarEventListeners();
        
        // Mostrar videojuegos en la interfaz
        controladorVista.mostrarVideojuegos();
        
        console.log('Aplicación inicializada correctamente');
    } catch (error) {
        console.error('Error al inicializar la aplicación:', error);
        controladorVista.mostrarMensaje('Error al cargar los datos iniciales', 'error');
    }
}

/**
 * Carga los datos iniciales desde el archivo JSON
 */
async function cargarDatosIniciales() {
    try {
        const respuesta = await fetch('./js/videojuegos.json');
        if (!respuesta.ok) {
            throw new Error('No se pudo cargar el archivo JSON');
        }
        const datos = await respuesta.json();
        gestorVideojuegos.cargarDatos(datos);
    } catch (error) {
        console.error('Error cargando datos iniciales:', error);
        throw error;
    }
}

/**
 * Configura todos los event listeners necesarios
 */
function configurarEventListeners() {
    // Botón agregar/actualizar
    document.getElementById('boton_Agregar').addEventListener('click', () => {
        controladorVista.manejarEnvioFormulario();
    });

    // Enter en el formulario
    document.querySelectorAll('input').forEach(input => {
        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                controladorVista.manejarEnvioFormulario();
            }
        });
    });
}

// Inicializar la aplicación cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', inicializarAplicacion);