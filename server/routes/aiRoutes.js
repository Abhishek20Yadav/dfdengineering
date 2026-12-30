const router = require('express').Router();
const ai = require('../controllers/aiController');

router.post('/study-guide', ai.handleStudyGuide);
router.post('/resume-assist', ai.handleResumeAssist);
router.post('/project-blueprint', ai.handleProjectBlueprint);
router.post('/role-roadmap', ai.handleRoleRoadmap);

module.exports = router;
