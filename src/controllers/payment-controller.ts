import { Request, Response } from 'express';
import PaymentRepository from '../repositories/mongo/payment-repository';

// Get all payments
export const findAllPayments = async (req: Request, res: Response) => {
    try {
      const payments = await PaymentRepository.findAllPayments();
      res.status(200).json(payments);
    } catch (error) {
        if(error instanceof Error)
            res.status(404).json({ error: true, message: error.message });
        else
            res.status(404).json({ error: true, message: error });
    }
};

// Find payment by payment ID
export const findPaymentById = async (req: Request, res: Response) => {
    try {
        const payment = await PaymentRepository.findPaymentById(req.params.paymentId);
        res.status(200).json(payment);
    } catch (error) {
        if(error instanceof Error)
            res.status(404).json({ error: true, message: error.message });
        else
            res.status(404).json({ error: true, message: error });
    }
};

const PaymentController = {
    findAllPayments,
    findPaymentById
};
  
export default PaymentController;