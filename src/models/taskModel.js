const db = require('../db');

const Task = {
    getAllByTeam: async (team_id) => {
        const query = 'SELECT * FROM tasks WHERE team_id = $1';
        const { rows } = await db.query(query, [team_id]);
        return rows;
    },
    create: async (title, description, assigned_to, team_id) => {
        const query = 'INSERT INTO tasks (title, description, assigned_to, team_id) VALUES ($1, $2, $3, $4) RETURNING *';
        const { rows } = await db.query(query, [title, description, assigned_to, team_id]);
        return rows[0];
    },
    update: async (id, title, description, status) => {
        const query = 'UPDATE tasks SET title = $1, description = $2, status = $3 WHERE id = $4 RETURNING *';
        const { rows } = await db.query(query, [title, description, status, id]);
        return rows[0];
    },
    delete: async (id) => {
        const query = 'DELETE FROM tasks WHERE id = $1 RETURNING *';
        const { rows } = await db.query(query, [id]);
        return rows[0];
    }
};

module.exports = Task;