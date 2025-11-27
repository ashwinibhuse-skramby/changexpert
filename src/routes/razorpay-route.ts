import express from 'express';
import RazorpayController from '../controllers/razorpay-controller';
import { authenticateToken, authorizeRoles } from '../middlewares/auth-middleware';

const razorpayRouter = express.Router();

razorpayRouter.post('/create-order', authenticateToken, authorizeRoles('student'), RazorpayController.createOrder);

export default razorpayRouter;
