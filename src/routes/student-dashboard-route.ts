import express from 'express';
import StudentDashboardController from '../controllers/student-dashboard-controller';
import { authenticateToken, authorizeRoles } from '../middlewares/auth-middleware';

const studentDashboardRouter = express.Router();

studentDashboardRouter.get('/find-student-profile', authenticateToken, authorizeRoles('student'), StudentDashboardController.findStudentProfileById);
studentDashboardRouter.post('/update-student-profile', authenticateToken, authorizeRoles('student'), StudentDashboardController.updateStudentProfileById);
studentDashboardRouter.get('/find-all-student-courses', authenticateToken, authorizeRoles('student'), StudentDashboardController.findAllStudentCoursesByStudentId);
studentDashboardRouter.get('/find-student-course-by-id/:studentCourseId', authenticateToken, authorizeRoles('student'), StudentDashboardController.findStudentCourseByStudentCourseId);

export default studentDashboardRouter;
