const db = require('../infrastructure/db');
const Vehiculo = require('../domain/vehiculo');
const moment = require('moment-timezone'); // 📌 agregar moment-timezone

class VehiculoService {
    // Listar todos los vehículos con hora en Colombia
    static async listar(){
        const result = await db.query('SELECT * FROM vehiculos ORDER BY id');
        return result.rows.map(v => ({
            ...v,
            hora_entrada: v.hora_entrada ? moment(v.hora_entrada).tz("America/Bogota").format('YYYY-MM-DD HH:mm:ss') : null,
            hora_salida: v.hora_salida ? moment(v.hora_salida).tz("America/Bogota").format('YYYY-MM-DD HH:mm:ss') : null
        }));
    }

    static async crear(placa, tipo){
        const v = new Vehiculo(placa, tipo);
        const result = await db.query(
            'INSERT INTO vehiculos (placa, tipo_vehiculo, hora_entrada) VALUES ($1,$2,$3) RETURNING id, placa, tipo_vehiculo, hora_entrada',
            [v.placa, v.tipo_vehiculo, v.hora_entrada] // ahora sí usa el objeto Vehiculo
        );
        // Formatear la hora al crear
        const vehiculo = result.rows[0];
        vehiculo.hora_entrada = moment(vehiculo.hora_entrada).tz("America/Bogota").format('YYYY-MM-DD HH:mm:ss');
        return vehiculo;
    }

    // ---------------------
    // Borrar vehículo por id
    // ---------------------
    static async borrar(id) {
        const result = await db.query('SELECT * FROM vehiculos WHERE id=$1', [id]);
        if(result.rows.length === 0) throw new Error('Vehículo no encontrado');
        await db.query('DELETE FROM vehiculos WHERE id=$1', [id]);
        return { mensaje: 'Vehículo eliminado correctamente', id };
    }

    static async registrarSalida(id){
        const result = await db.query('SELECT * FROM vehiculos WHERE id=$1', [id]);
        if(result.rows.length === 0) throw new Error('Vehículo no encontrado');
        const v = result.rows[0];
        const vehiculo = new Vehiculo(v.placa, v.tipo_vehiculo);
        vehiculo.hora_entrada = v.hora_entrada;
        vehiculo.hora_salida = new Date();
        vehiculo.tarifa = vehiculo.calcularTarifa();

        await db.query(
            'UPDATE vehiculos SET hora_salida=$1, tarifa=$2 WHERE id=$3',
            [vehiculo.hora_salida, vehiculo.tarifa, id]
        );

        // Formatear horas al estilo Colombia
        vehiculo.hora_entrada = moment(vehiculo.hora_entrada).tz("America/Bogota").format('YYYY-MM-DD HH:mm:ss');
        vehiculo.hora_salida = moment(vehiculo.hora_salida).tz("America/Bogota").format('YYYY-MM-DD HH:mm:ss');

        return vehiculo;
    }
}

module.exports = VehiculoService;
