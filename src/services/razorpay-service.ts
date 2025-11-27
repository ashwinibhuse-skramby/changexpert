import Razorpay from 'razorpay';
import dotenv from 'dotenv';
import crypto from 'crypto';

dotenv.config()

const razorpay = new Razorpay({
    key_id: process.env.razorpay_key_id,
    key_secret: process.env.razorpay_key_secret,
});

export const createOrder = async (options: any) => {
    try {
        const razorpayOrder = await razorpay.orders.create(options);
        return razorpayOrder;
    } catch (error) {
        console.log(error)
        return {
            error: true,
            message: "Failed to create payment order"
        }
    }
};

export const verifyPayment = async (razorpayResponse: any) => {
    try {
        const secret: any = process.env.razorpay_key_secret;
    
        const generated_signature = crypto
                                      .createHmac('sha256', secret)
                                      .update(razorpayResponse.razorpay_order_id + '|' + razorpayResponse.razorpay_payment_id)
                                      .digest('hex');
    
        if (generated_signature === razorpayResponse.razorpay_signature) {
            return {
                error: false,
                message: "Payment succeeded"
            }
        } else {
            return {
                error: true,
                message: "Payment failed"
            }
        }
    } catch (error) {
        return {
            error: true,
            message: "Payment failed"
        }
    }
};

export const refundPayment = async (paymentId: string, amount?: number) => {
    try {
        const options: any = {};
        if (amount) {
            options.amount = amount; // Amount in paise (₹1 = 100 paise)
        }

        const refund = await razorpay.payments.refund(paymentId, options);
        return {
            error: false,
            message: 'Refund initiated successfully',
            data: {
                refund
            }
        };
    } catch (error: any) {
        return {
            error: true,
            message: error.message || 'Refund failed'
        };
    }
};

export const getRefundStatus = async (refundId: string) => {
    try {
        const refund = await razorpay.refunds.fetch(refundId);

        return {
            error: false,
            message: 'Refund fetched successfully',
            data: refund
        };
    } catch (error: any) {
        return {
            error: true,
            message: error.message || 'Failed to fetch refund status'
        };
    }
};

const RazorpayService = { 
  createOrder,
  verifyPayment,
  refundPayment,
  getRefundStatus
};

export default RazorpayService;
