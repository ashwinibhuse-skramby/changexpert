import { Request, Response } from 'express';
import CoursePaymentInstallmentRepository from '../repositories/mongo/course-payment-installment-repository';
import { IUser } from '../types/user';
import RazorpayService from '../services/razorpay-service';
import PaymentRepository from '../repositories/mongo/payment-repository';

// Get all coursePaymentInstallments
export const findAllCoursePaymentInstallments = async (req: Request, res: Response) => {
    try {
      const coursePaymentInstallments = await CoursePaymentInstallmentRepository.findAllCoursePaymentInstallments();
      res.status(200).json(coursePaymentInstallments);
    } catch (error) {
        if(error instanceof Error)
            res.status(404).json({ message: error.message });
        else
            res.status(404).json({ message: error });
    }
};
 
// Find coursePaymentInstallment by coursePaymentInstallment ID
export const findCoursePaymentInstallmentById = async (req: Request, res: Response) => {
    try {
        const coursePaymentInstallment = await CoursePaymentInstallmentRepository.findCoursePaymentInstallmentById(req.params.coursePaymentInstallmentId);
        res.status(200).json(coursePaymentInstallment);
    } catch (error) {
        if(error instanceof Error)
            res.status(404).json({ message: error.message });
        else
            res.status(404).json({ message: error });
    }
};
 
 
// Update coursePaymentInstallment by coursePaymentInstallment ID
export const updateCoursePaymentInstallmentById = async (req: Request, res: Response) => {
    try {
        let userData: any = req.user as IUser;

        const razorpayResponse = {
            razorpay_order_id: req.body.razorpay_order_id,
            razorpay_payment_id: req.body.razorpay_payment_id,
            razorpay_signature: req.body.razorpay_signature
        }
    
        const verifyPaymentResponse = await RazorpayService.verifyPayment(razorpayResponse)
    
        if (!verifyPaymentResponse.error) {
            // Signature matched – payment is verified

            const paymentData: any = {
                student: userData.userId,
                amount: req.body.amount,
                paymentType: "Purchased",
                razorpayOrderId: req.body.razorpay_order_id,
                razorpayPaymentId: req.body.razorpay_payment_id,
                razorpaySecretId: req.body.razorpay_signature,
                remarks: req.body.remarks,
            }
            const paymentResponse: any = await PaymentRepository.createPayment(paymentData, userData);

            let updateCoursePaymentInstallmentData: any = {
                payment: paymentResponse.data.payment._id,
                paymentStatus: 'Paid',
                paidDate: new Date()
            }
            const updatedCoursePaymentInstallment = await CoursePaymentInstallmentRepository.updateCoursePaymentInstallmentById(req.params.coursePaymentInstallmentId, updateCoursePaymentInstallmentData, userData);
            res.status(200).json({
                error: false,
                message: 'Payment completed successfully',
                data: {
                    payment: paymentResponse.data?.payment,
                    coursePaymentInstallment: updatedCoursePaymentInstallment.data?.coursePaymentInstallment
                }
            });
        } else {
            // Signature mismatch
            res.status(400).json({
                error: true,
                message: 'Payment failed'
            });
        }
    } catch (error) {
        if(error instanceof Error)
            res.status(400).json({ message: error.message });
        else
            res.status(400).json({ message: error });
    }
};

const CoursePaymentInstallmentController = {
    findAllCoursePaymentInstallments,
    findCoursePaymentInstallmentById,
    updateCoursePaymentInstallmentById
};
  
export default CoursePaymentInstallmentController;