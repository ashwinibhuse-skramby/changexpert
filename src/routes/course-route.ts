import express from 'express';
import CourseController from '../controllers/course-controller';
import { authenticateToken, authorizeRoles } from '../middlewares/auth-middleware';
import upload from '../middlewares/upload-middleware';
import uploadSyllabus from '../middlewares/syllabus-upload-middleware';

const combinedUploads = upload.fields([
  { name: 'courseImage', maxCount: 1 },
  { name: 'courseSyllabus', maxCount: 1 }
]);

const courseRouter = express.Router();

// courseRouter.post('/', authenticateToken, authorizeRoles('admin', 'superadmin'), CourseController.createCourse);


courseRouter.post('/',authenticateToken,authorizeRoles('admin', 'superadmin'),combinedUploads,CourseController.createCourse);

courseRouter.get('/', authenticateToken, authorizeRoles('admin', 'superadmin'), CourseController.findAllCourses);
courseRouter.get('/:courseId', authenticateToken, authorizeRoles('admin', 'superadmin'), CourseController.findCourseById);

courseRouter.put('/update-image/:courseId',authenticateToken,authorizeRoles('admin', 'superadmin'), upload.single('courseImage'), CourseController.updateCourseImage);
courseRouter.put('/update-syllabus/:courseId',authenticateToken,authorizeRoles('admin', 'superadmin'),uploadSyllabus.single('courseSyllabus'),CourseController.updateCourseSyllabus);

courseRouter.put('/:courseId', authenticateToken, authorizeRoles('admin', 'superadmin'), CourseController.updateCourseById);
courseRouter.delete('/:courseId', authenticateToken, authorizeRoles('admin', 'superadmin'), CourseController.deleteCourseById);
courseRouter.post('/delete/multiple-courses', authenticateToken, authorizeRoles('admin', 'superadmin'), CourseController.deleteMultipleCourseById);
courseRouter.get('/find/all-deleted-courses', authenticateToken, authorizeRoles('admin', 'superadmin'), CourseController.findAllDeletedCourses);
courseRouter.put('/restore/:courseId', authenticateToken, authorizeRoles('admin', 'superadmin'), CourseController.restoreCourseById);

courseRouter.get('/find-courses', CourseController.findAllCourses);
courseRouter.get('/find-course-by-id/:courseId', CourseController.findCourseById);

export default courseRouter;
