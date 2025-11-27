import express from 'express';
import CourseFeeController from '../controllers/course-fee-controller';
import { authenticateToken, authorizeRoles } from '../middlewares/auth-middleware';

const courseFeeRouter = express.Router();

courseFeeRouter.post('/', authenticateToken, authorizeRoles('admin', 'superadmin'), CourseFeeController.createCourseFee);
courseFeeRouter.get('/', authenticateToken, authorizeRoles('admin', 'superadmin'), CourseFeeController.findAllCourseFees);
courseFeeRouter.get('/:courseFeeId', authenticateToken, authorizeRoles('admin', 'superadmin'), CourseFeeController.findCourseFeeById);
courseFeeRouter.put('/:courseFeeId', authenticateToken, authorizeRoles('admin', 'superadmin'), CourseFeeController.updateCourseFeeById);
courseFeeRouter.delete('/:courseFeeId', authenticateToken, authorizeRoles('admin', 'superadmin'), CourseFeeController.deleteCourseFeeById);
courseFeeRouter.post('/delete/multiple-courseFees', authenticateToken, authorizeRoles('admin', 'superadmin'), CourseFeeController.deleteMultipleCourseFeeById);
courseFeeRouter.get('/find/all-deleted-courseFees', authenticateToken, authorizeRoles('admin', 'superadmin'), CourseFeeController.findAllDeletedCourseFees);
courseFeeRouter.put('/restore/:courseFeeId', authenticateToken, authorizeRoles('admin', 'superadmin'), CourseFeeController.restoreCourseFeeById);

courseFeeRouter.get('/find-course-fees-by-course-id/:courseId', CourseFeeController.findAllCourseFeesByCourseId);

export default courseFeeRouter;
