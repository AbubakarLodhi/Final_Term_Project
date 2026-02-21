const express = require('express');
const router = express.Router();
const enrollmentController = require('../controllers/enrollmentController');
const authMiddleware = require('../middleware/auth');

router.get('/', authMiddleware, enrollmentController.getAllEnrollments);
router.get('/student/:studentId', authMiddleware, enrollmentController.getEnrollmentsByStudent);
router.get('/course/:courseId', authMiddleware, enrollmentController.getEnrollmentsByCourse);
router.post('/', authMiddleware, enrollmentController.createEnrollment);
router.post('/mark-completed', authMiddleware, enrollmentController.markLessonCompleted);
router.put('/:id', authMiddleware, enrollmentController.updateEnrollment);
router.delete('/:id', authMiddleware, enrollmentController.deleteEnrollment);

module.exports = router;
