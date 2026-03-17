const db = require('../db');

const Team = {
    create: async (name, created_by) => {
        const query = 'INSERT INTO teams (name, created_by) VALUES ($1, $2) RETURNING *';
        const { rows } = await db.query(query, [name, created_by]);
        return rows[0];
    },
    addMember: async (team_id, user_id) => {
        const query = 'INSERT INTO team_members (team_id, user_id) VALUES ($1, $2) RETURNING *';
        const { rows } = await db.query(query, [team_id, user_id]);
        return rows[0];
    },
    getMembers: async (team_id) => {
        const query = `
            SELECT u.id, u.name, u.email 
            FROM users u 
            JOIN team_members tm ON u.id = tm.user_id 
            WHERE tm.team_id = $1`;
        const { rows } = await db.query(query, [team_id]);
        return rows;
    }
};

module.exports = Team;
