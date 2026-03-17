const Task = require('../models/taskModel');

exports.getTasks = async (req, res) => {
    try {
        const { team_id } = req.query; 
        const tasks = await Task.getAllByTeam(team_id);
        res.json(tasks);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.createTask = async (req, res) => {
    try {
        const { title, description, assigned_to, team_id } = req.body;
        const newTask = await Task.create(title, description, assigned_to, team_id);
        res.status(201).json(newTask);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.updateTask = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, description, status } = req.body;
        const updatedTask = await Task.update(id, title, description, status);
        res.json(updatedTask);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.deleteTask = async (req, res) => {
    try {
        const { id } = req.params;
        await Task.delete(id);
        res.json({ message: "Tarea eliminada" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};