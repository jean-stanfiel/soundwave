const { Artista, Cancion } = require('../models');

// --- RUTAS PARA LAS VISTAS (PÁGINAS) ---

// Renderizar la página principal de la playlist
exports.renderPlaylist = async (req, res) => {
    try {
        const artistas = await Artista.findAll({ raw: true });
        res.render('playlist', {
            title: 'SoundWave - Tu música',
            artistas: artistas 
        });
    } catch (error) {
        console.error(error);
        res.status(500).send('Error en el servidor');
    }
};

// Renderizar la página para agregar un artista
exports.renderAgregar = (req, res) => {
    res.render('agregar', {
        title: 'Agregar Nuevo Artista'
    });
};

// GET /artistas -> Obtener todos los artistas en formato JSON
exports.listar = async (req, res) => {
    try {
        const artistas = await Artista.findAll({ raw: true });
        res.json(artistas);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Error al obtener artistas' });
    }
};

// POST /artistas/agregar -> Crea el artista y redirige a la playlist
exports.crear = async (req, res) => {
    try {
        const { nombre, genero, pais } = req.body;
        await Artista.create({ nombre, genero, pais });
        res.redirect('/soundwave');
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Error al crear artista' });
    }
};

// POST /artistas/:id/actualizar -> Actualiza el artista y redirige
exports.actualizar = async (req, res) => {
    try {
        const artistaId = req.params.id;
        const { nombre, genero, pais } = req.body;
        
        const artista = await Artista.findByPk(artistaId);
        if (!artista) {
            return res.status(404).json({ error: 'Artista no encontrado' });
        }
        
        await artista.update({ nombre, genero, pais });
        res.redirect('/soundwave');
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Error al actualizar artista' });
    }
};

// GET /artistas/:id/eliminar -> Elimina el artista y redirige
exports.eliminar = async (req, res) => {
    try {
        const artistaId = req.params.id;
        const artista = await Artista.findByPk(artistaId);
        
        if (!artista) {
            return res.status(404).send('Artista no encontrado');
        }
        
        await artista.destroy();
        
        // LA CLAVE ESTÁ AQUÍ: Redirigimos a la playlist en lugar de enviar un JSON
        res.redirect('/soundwave');
    } catch (error) {
        console.error(error);
        res.status(500).send('Error al intentar eliminar el artista');
    }
}; 

// POST /artistas/:id/canciones -> Agrega una canción a un artista específico
exports.agregarCancion = async (req, res) => {
    try {
        const artistaId = req.params.id;
        const { titulo, album, duracion, url } = req.body;
        const nuevaCancion = await Cancion.create({ 
            titulo, 
            album,
            duracion, 
            url,
            ArtistaId: artistaId 
        });
        res.status(201).json(nuevaCancion);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Error al agregar canción' });
    }
};

// Renderizar la página para editar un artista específico
exports.renderEditar = async (req, res) => {
    try {
        const artistaId = req.params.id;
        // Buscamos el artista por su ID
        const artista = await Artista.findByPk(artistaId, { raw: true });
        
        if (!artista) {
            return res.status(404).send('Artista no encontrado');
        }

        // Renderizamos una vista llamada 'actualizar' (que tendrás que crear) y le pasamos los datos
        res.render('actualizar', {
            title: 'Editar Artista',
            artista: artista
        });
    } catch (error) {
        console.error(error);
        res.status(500).send('Error en el servidor al cargar la vista de edición');
    }
};

// Renderizar la página para agregar canciones a un artista
exports.renderCanciones = async (req, res) => {
    try {
        const artistaId = req.params.id;
        // Buscamos al artista para saber a quién le estamos agregando la canción
        const artista = await Artista.findByPk(artistaId, { raw: true });
        
        if (!artista) {
            return res.status(404).send('Artista no encontrado');
        }

        // Renderizamos una vista llamada 'canciones' (que tendrás que crear en tu carpeta views)
        res.render('canciones', {
            title: `Agregar Canción a ${artista.nombre}`,
            artista: artista
        });
    } catch (error) {
        console.error(error);
        res.status(500).send('Error en el servidor al cargar la vista de canciones');
    }
};

// GET /artistas/:id/canciones -> Página que muestra las canciones de un artista específico
exports.listarCanciones = async (req, res) => {
    try {
        const artistaId = req.params.id;
        const canciones = await Cancion.findAll({ where: { ArtistaId: artistaId }, raw: true });
        res.json(canciones);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Error al obtener canciones' });
    }
};

// Renderizar la página para agregar una canción a un artista específico
exports.renderAgregarCancion = async (req, res) => {
    try {
        const artistaId = req.params.id;
        
        // Buscamos al artista en la base de datos para saber a quién le agregaremos la canción
        const artista = await Artista.findByPk(artistaId, { raw: true });
        
        if (!artista) {
            return res.status(404).send('Artista no encontrado');
        }

        // Renderizamos una vista (por ejemplo, 'agregar_cancion.hbs') y le pasamos los datos del artista
        res.render('agregar_cancion', {
            title: `Agregar Canción a ${artista.nombre}`,
            artista: artista
        });
    } catch (error) {
        console.error(error);
        res.status(500).send('Error en el servidor al cargar la vista para agregar canción');
    }
};
