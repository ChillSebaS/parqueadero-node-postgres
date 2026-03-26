const db = require('../infrastructure/db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

class UsuarioService {
    static async register(username, password){
        const hash = await bcrypt.hash(password, 10);
        const result = await db.query('INSERT INTO usuarios (username, password) VALUES ($1,$2) RETURNING id', [username, hash]);
        return result.rows[0];
    }

    static async login(username, password){
        const result = await db.query('SELECT * FROM usuarios WHERE username=$1', [username]);
        if(result.rows.length === 0) throw new Error('Usuario no encontrado');
        const user = result.rows[0];
        const valid = await bcrypt.compare(password, user.password);
        if(!valid) throw new Error('Contraseña incorrecta');
        const token = jwt.sign({id: user.id}, 'SECRET_KEY', {expiresIn: '1h'});
        return token;
    }
}

module.exports = UsuarioService;
