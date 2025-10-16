/*
Clase GestorVideojuegos - Gestiona el CRUD completo de videojuegos
 Encargada de manejar la lista de videojuegos con todas las operaciones
 */
export class GestorVideojuegos {
    constructor() {
        this.listaVideojuegos = []; // Lista de videojuegos
    }

    /*
    Obtiene toda la lista de videojuegos
    Lista completa de videojuegos
     */
    obtenerLista() {
        try {
            if (!this.listaVideojuegos) {
                throw new Error('La lista no está inicializada');
            }
            return this.listaVideojuegos;
        } catch (error) {
            console.error('Error al obtener lista:', error);
            throw error;
        }
    }

    /*
    Obtiene un videojuego por su ID
    ID del videojuego a buscar
     Videojuego encontrado o null si no existe
     */
    obtenerPorId(id) {
        try {
            if (!this.listaVideojuegos) {
                throw new Error('La lista no está inicializada');
            }
            if (!id) {
                throw new Error('El ID no puede estar vacío');
            }

            const videojuego = this.listaVideojuegos.find(vj => vj.id === id);
            if (!videojuego) {
                throw new Error(`No se encontro el videojuego con ID: ${id}`);
            }
            return videojuego;
        } catch (error) {
            console.error('Error al obtener videojuego:', error);
            throw error;
        }
    }

    /*Agrega un nuevo videojuego a la lista
     Objeto videojuego a agregar
     */
    agregar(videojuego) {
        try {
            if (!this.listaVideojuegos) {
                throw new Error('La lista no está inicializada');
            }
            if (!videojuego || !videojuego.titulo || !videojuego.descripcion || !videojuego.plataforma) {
                throw new Error('Todos los campos (titulo, descripcion, plataforma) son obligatorios');
            }

            // Generar ID único
            const nuevoId = this.listaVideojuegos.length > 0 
                ? Math.max(...this.listaVideojuegos.map(vj => vj.id)) + 1 
                : 1;
            
            videojuego.id = nuevoId;
            this.listaVideojuegos.push(videojuego);
            return videojuego;
        } catch (error) {
            console.error('Error al agregar videojuego:', error);
            throw error;
        }
    }

    /*Actualiza los datos de un videojuego existente
     ID del videojuego a actualizar
     Nuevos datos del videojuego*/
    actualizar(id, nuevosDatos) {
        try {
            if (!this.listaVideojuegos) {
                throw new Error('La lista no está inicializada');
            }
            if (!id) {
                throw new Error('El ID no puede estar vacio');
            }
            if (!nuevosDatos.titulo || !nuevosDatos.descripcion || !nuevosDatos.plataforma) {
                throw new Error('Todos los campos (titulo, descripciin, plataforma) son obligatorios');
            }

            const indice = this.listaVideojuegos.findIndex(vj => vj.id === id);
            if (indice === -1) {
                throw new Error(`No se encontró el videojuego con ID: ${id}`);
            }

            this.listaVideojuegos[indice] = { ...this.listaVideojuegos[indice], ...nuevosDatos };
            return this.listaVideojuegos[indice];
        } catch (error) {
            console.error('Error al actualizar videojuego:', error);
            throw error;
        }
    }

    /*ID del videojuego a eliminar*/
    eliminar(id) {
        try {
            if (!this.listaVideojuegos) {
                throw new Error('La lista no está inicializada');
            }
            if (!id) {
                throw new Error('El ID no puede estar vacío');
            }

            const indice = this.listaVideojuegos.findIndex(vj => vj.id === id);
            if (indice === -1) {
                throw new Error(`No se encontro el videojuego con ID: ${id}`);
            }

            this.listaVideojuegos.splice(indice, 1);
            return true;
        } catch (error) {
            console.error('Error al eliminar videojuego:', error);
            throw error;
        }
    }

    /*Array de videojuegos a cargar*/
    cargarDatos(datos) {
        try {
            if (!datos || !Array.isArray(datos)) {
                throw new Error('Los datos deben ser un array valido');
            }
            this.listaVideojuegos = datos;
        } catch (error) {
            console.error('Error al cargar datos:', error);
            throw error;
        }
    }
}