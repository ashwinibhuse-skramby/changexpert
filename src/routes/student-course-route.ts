import express from 'express';
import StudentCourseController from '../controllers/student-course-controller';
import { authenticateToken, authorizeRoles } from '../middlewares/auth-middleware';
 
const studentCourseRouter = express.Router();

studentCourseRouter.post('/', authenticateToken, authorizeRoles('student'), StudentCourseController.createStudentCourse);
studentCourseRouter.post('/free-course', authenticateToken, authorizeRoles('student'), StudentCourseController.createFreeStudentCourse);
studentCourseRouter.get('/', authenticateToken, authorizeRoles('admin', 'superadmin'), StudentCourseController.findAllStudentCourses);
studentCourseRouter.get('/:studentCourseId', authenticateToken, authorizeRoles('admin', 'superadmin'), StudentCourseController.findStudentCourseById);

export default studentCourseRouter;