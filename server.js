const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');

const usuariosRoute = require('./routes/usuarios');
const vehiculosRoute = require('./routes/vehiculos');

const app = express();
app.use(cors());
app.use(bodyParser.json());

app.use('/usuarios', usuariosRoute);
app.use('/vehiculos', vehiculosRoute);
app.use(express.static('public'));

app.listen(3000, '0.0.0.0', () => console.log('Servidor corriendo en puerto 3000'));
