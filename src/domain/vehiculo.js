// src/domain/vehiculo.js

class Vehiculo {
    constructor(placa, tipo_vehiculo) {
        this.placa = placa;                 // Placa del vehículo
        this.tipo_vehiculo = tipo_vehiculo; // 'auto' o 'moto'
        this.hora_entrada = new Date();     // Hora de ingreso al parqueadero
        this.hora_salida = null;            // Se llenará al registrar salida
        this.tarifa = null;                 // Se calculará al registrar salida
    }

    // Calcula la tarifa según el tipo de vehículo y horas estacionado
    calcularTarifa() {
        if (!this.hora_salida) {
            this.hora_salida = new Date();
        }

        // Diferencia en milisegundos, convertida a horas redondeadas hacia arriba
        const horas = Math.ceil((this.hora_salida - this.hora_entrada) / 1000 / 3600);

        let tarifaHora = 0;
        if (this.tipo_vehiculo === 'auto') {
            tarifaHora = 2000; // Tarifa por hora para autos
        } else if (this.tipo_vehiculo === 'moto') {
            tarifaHora = 1500; // Tarifa por hora para motos
        } else {
            throw new Error('Tipo de vehículo no válido');
        }

        this.tarifa = horas * tarifaHora;
        return this.tarifa;
    }
}

module.exports = Vehiculo;
