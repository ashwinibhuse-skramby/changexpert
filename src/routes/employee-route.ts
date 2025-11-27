import { Router } from 'express';
import EmployeeController from '../controllers/employee-controller';
import { authenticateToken, authorizeRoles } from '../middlewares/auth-middleware';
import employeePhotoUpload from '../middlewares/employee-photo-upload-middleware';

const employeeRouter = Router();

employeeRouter.post('/signup', authenticateToken, authorizeRoles('admin', 'superadmin'), EmployeeController.signup);
employeeRouter.post('/signin', EmployeeController.signin);
employeeRouter.post('/refresh', EmployeeController.refresh);
employeeRouter.get('/',authenticateToken,authorizeRoles('admin', 'superadmin'),EmployeeController.findAllEmployees);
employeeRouter.get('/:employeeId', authenticateToken, authorizeRoles('admin', 'superadmin'), EmployeeController.findEmployeeById);
employeeRouter.put('/upload-profile-photo/:employeeId',authenticateToken,authorizeRoles('admin', 'superadmin'),employeePhotoUpload.single('employeeProfilePhoto'),EmployeeController.updateEmployeeProfilePhoto);

export default employeeRouter;


