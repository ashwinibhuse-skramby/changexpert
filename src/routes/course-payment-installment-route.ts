import express from 'express';
import CoursePaymentInstallmentController from '../controllers/course-payment-installment-controller';
import { authenticateToken, authorizeRoles } from '../middlewares/auth-middleware';

const coursePaymentInstallmentRouter = express.Router();

coursePaymentInstallmentRouter.get('/', authenticateToken, authorizeRoles('admin', 'superadmin'), CoursePaymentInstallmentController.findAllCoursePaymentInstallments);
coursePaymentInstallmentRouter.get('/:coursePaymentInstallmentId', authenticateToken, authorizeRoles('admin', 'superadmin'), CoursePaymentInstallmentController.findCoursePaymentInstallmentById);
coursePaymentInstallmentRouter.put('/pay-installment/:coursePaymentInstallmentId', authenticateToken, authorizeRoles('student'), CoursePaymentInstallmentController.updateCoursePaymentInstallmentById);

export default coursePaymentInstallmentRouter;