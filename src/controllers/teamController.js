const Team = require('../models/teamModel');

exports.createTeam = async (req, res) => {
    try {
        const { name, created_by } = req.body;
        const team = await Team.create(name, created_by);
        res.status(201).json(team);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.addMember = async (req, res) => {
    try {
        const { id } = req.params;
        const { user_id } = req.body;
        const member = await Team.addMember(id, user_id);
        res.status(201).json(member);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.listMembers = async (req, res) => {
    try {
        const { id } = req.params;
        const members = await Team.getMembers(id);
        res.json(members);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};