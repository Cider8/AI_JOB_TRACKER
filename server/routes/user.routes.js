const express = require('express');
const router = express.Router();
const verifyToken = require('../middleware/auth.middleware');
const userController = require('../controllers/user.controller');

router.use(verifyToken);

router.get('/profile', userController.getProfile);
router.patch('/skills', userController.updateSkills);

module.exports = router;
