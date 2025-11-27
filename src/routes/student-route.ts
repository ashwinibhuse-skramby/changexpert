// src/routes/student-route.ts

import { Router } from 'express';
import StudentController from '../controllers/student-controller';
import { authenticateToken, authorizeRoles } from '../middlewares/auth-middleware';
import studentPhotoUpload from '../middlewares/student-photo-upload-middleware';

const studentRouter = Router();

studentRouter.post('/signup', StudentController.signup);
studentRouter.post('/signin', StudentController.signin);
studentRouter.post('/refresh', StudentController.refresh);

studentRouter.get('/', authenticateToken, authorizeRoles('admin', 'superadmin'), StudentController.findAllStudents);
studentRouter.get('/:studentId', authenticateToken, authorizeRoles('admin', 'superadmin'), StudentController.findStudentById);
studentRouter.put('/upload-profile-photo/:studentId', authenticateToken, authorizeRoles('student'),  studentPhotoUpload.single('studentProfilePhoto'), StudentController.updateStudentProfilePhoto);

export default studentRouter;
