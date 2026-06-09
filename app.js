
// 1. Importar express y el motor de plantillas Handlebars
const express = require('express');
const { engine } = require('express-handlebars');

// 2. Importar dotenv para cargar variables de entorno
require('dotenv').config();
const api = require('./routes/api');
const { sequelize, Artista } = require('./models');

// 3. Crear la aplicación Express
const app = express();

// 4. Configurar Handlebars como motor de plantillas
app.engine('.hbs', engine({ extname: '.hbs' }));

// 5. Establecer el motor por defecto
app.set('view engine', '.hbs');

// 6. Middleware para parsear JSON
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(express.static(__dirname + '/public'));
app.use('/', api);

// 8. Iniciar el servidor después de sincronizar la base de datos

const PORT = process.env.PORT || 3000;
sequelize.sync().then(() => {
    app.listen(PORT, () => {
        console.log('Servidor en puerto ' + PORT);
    });
});