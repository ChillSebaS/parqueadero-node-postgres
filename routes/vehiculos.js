// routes/vehiculos.js
const express = require('express');
const router = express.Router();
const VehiculoService = require('../src/application/vehiculoService');

// ---------------------
// Registrar un vehículo
// ---------------------
router.post('/', async (req, res) => {
    try {
        const { placa, tipo_vehiculo } = req.body;
        if (!placa || !tipo_vehiculo) {
            return res.status(400).json({ error: 'Faltan datos: placa o tipo_vehiculo' });
        }

        const vehiculo = await VehiculoService.crear(placa, tipo_vehiculo);
        res.status(201).json({ mensaje: 'Vehículo registrado', vehiculo });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// ---------------------
// Listar todos los vehículos
// ---------------------
router.get('/', async (req, res) => {
    try {
        const vehiculos = await VehiculoService.listar();
        res.status(200).json(vehiculos);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});
// ---------------------
// Borrar un vehículo
// ---------------------
router.delete('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const resultado = await VehiculoService.borrar(id);
        res.status(200).json(resultado);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// ---------------------
// Registrar salida y calcular tarifa
// ---------------------
router.put('/salida/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const vehiculo = await VehiculoService.registrarSalida(id);
        res.status(200).json({ mensaje: 'Salida registrada', vehiculo });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
