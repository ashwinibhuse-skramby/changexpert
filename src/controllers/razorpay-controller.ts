import { Request, Response } from 'express';
import RazorpayService from '../services/razorpay-service';
import { IUser } from '../types/user';

// Create order products
export const createOrder = async (req: Request, res: Response) => {
    try {
      let userData: any = req.user as IUser;
      
      const { amount, currency = 'INR', receipt } = req.body;

      const options = {
        amount: amount * 100, // Amount in paise (e.g. ₹500 = 50000)
        currency,
        receipt: receipt || `receipt_${Date.now()}`
      };

      const razorpayOrder = await RazorpayService.createOrder(options)
      res.status(201).json({
        error: false,
        message: 'Payment order created!',
        data: {
          razorpayOrder: razorpayOrder
        }
      });
    } catch (error) {
      if(error instanceof Error)
        res.status(500).json({ error: true, message: error.message });
      else
        res.status(500).json({ error: true, message: error });
    }
};

const RazorpayController = {
    createOrder
};

export default RazorpayController;