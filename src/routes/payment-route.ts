import express from 'express';
import PaymentController from '../controllers/payment-controller';
import { authenticateToken, authorizeRoles } from '../middlewares/auth-middleware';

const paymentRouter = express.Router();

paymentRouter.get('/', authenticateToken, authorizeRoles('admin', 'superadmin'), PaymentController.findAllPayments);
paymentRouter.get('/:paymentId', authenticateToken, authorizeRoles('admin', 'superadmin'), PaymentController.findPaymentById);

export default paymentRouter;
