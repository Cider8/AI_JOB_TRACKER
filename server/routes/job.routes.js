const express = require('express');
const router = express.Router();
const verifyToken = require('../middleware/auth.middleware');
const jobController = require('../controllers/job.controller');
const aiController = require('../controllers/ai.controller');

router.use(verifyToken);

router.get('/', jobController.getAllJobs);
router.post('/', jobController.createJob);
router.post('/:id/notes', jobController.addNote);
router.post('/:id/analyse', aiController.analyseJob);
router.get('/:id', jobController.getJobById);
router.patch('/:id', jobController.updateJob);
router.delete('/:id', jobController.deleteJob);

module.exports = router;
