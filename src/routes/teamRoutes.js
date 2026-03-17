const express = require('express');
const router = express.Router();
const teamController = require('../controllers/teamController');

router.post('/', teamController.createTeam);
router.post('/:id/members', teamController.addMember);
router.get('/:id/members', teamController.listMembers);

module.exports = router;