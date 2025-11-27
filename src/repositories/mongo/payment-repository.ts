import Payment, { IPayment } from '../../models/mongo/payment-model';
import { IUser } from '../../types/user';

export const createPayment = async (paymentData: IPayment, userData: IUser) => {
  try {
    const payment = new Payment({
        student: paymentData.student,
        amount: paymentData.amount,
        paymentType: paymentData.paymentType,
        razorpayOrderId: paymentData.razorpayOrderId,
        razorpayPaymentId: paymentData.razorpayPaymentId,
        razorpaySecretId: paymentData.razorpaySecretId,
        remarks: paymentData.remarks,
        createdBy: userData.userId,
        updatedBy: userData.userId
    });

    let newPayment = await payment.save();

    return {
        error: false,
        message: 'Payment created successfully',
        data: {
          payment: newPayment || {}
        }
    }
  } catch (error) {
    if(error instanceof Error) {
        return {
            error: true,
            message: error.message
        }
    } else {
        console.log("error", error)
        return {
            error: true,
            message: "Something went wrong"
        }
    }
  }
};

export const findAllPayments = async (status?: string) => {
  try {
    status = status || 'Active'
    const payments = await Payment.find({ status }).populate('student');
    if (!payments.length) {
      return {
        error: true,
        message: 'No payments found'
      };
    }

    return {
      error: false,
      message: 'Payments fetched successfully',
      data: {
        payments
      }
    };
  } catch (error) {
    if(error instanceof Error) {
        return {
            error: true,
            message: error.message
        }
    } else {
        console.log("error", error)
        return {
            error: true,
            message: "Something went wrong"
        }
    }
  }
};

export const findPaymentById = async (paymentId: string) => {
  try {
    const payment = await Payment.findOne({ _id: paymentId, status: 'Active' }).populate('student');
    if (!payment) {
      return {
        error: true,
        message: 'Payment not found'
      };
    }

    return {
      error: false,
      message: 'Payment fetched successfully',
      data: {
        payment
      }
    };
  } catch (error: any) {
    if(error instanceof Error) {
        return {
            error: true,
            message: error.message
        }
    } else {
        console.log("error", error)
        return {
            error: true,
            message: "Something went wrong"
        }
    }
  }
};

const PaymentRepository = { 
  createPayment,
  findAllPayments,
  findPaymentById
};

export default PaymentRepository;