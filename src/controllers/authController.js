const User = require('../models/userModel');
const bcrypt = require('bcrypt');

const register = async (req, res) => {
    const { name, email, password } = req.body;
    try {
        const hashedPassword = await bcrypt.hash(password, 10); // Hashear contraseña [cite: 59]
        const newUser = await User.create(name, email, hashedPassword);
        res.status(201).json(newUser);
    } catch (error) {
        res.status(500).json({ error: "Error al registrar usuario" });
    }
};

const login = async (req, res) => {
    const { email, password } = req.body;
    try {
        const user = await User.findByEmail(email);
        if (user && await bcrypt.compare(password, user.password)) { // Verificar con bcrypt [cite: 59]
            res.json({ message: "Bienvenido", user: { id: user.id, name: user.name } });
        } else {
            res.status(401).json({ error: "Credenciales incorrectas" });
        }
    } catch (error) {
        res.status(500).json({ error: "Error en el servidor" });
    }
};

module.exports = { register, login };