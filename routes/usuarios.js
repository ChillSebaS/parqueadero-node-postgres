const express = require('express');
const router = express.Router();
const UsuarioService = require('../src/application/usuarioService');

router.post('/register', async (req,res)=>{
    try {
        const user = await UsuarioService.register(req.body.username, req.body.password);
        res.json({msg:'Usuario registrado', id:user.id});
    } catch(err) { res.status(500).json({error: err.message}); }
});

router.post('/login', async (req,res)=>{
    try {
        const token = await UsuarioService.login(req.body.username, req.body.password);
        res.json({token});
    } catch(err){ res.status(400).json({error: err.message}); }
});

module.exports = router;
