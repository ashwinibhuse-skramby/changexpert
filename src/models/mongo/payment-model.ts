import mongoose, { CallbackError, Document, Schema } from 'mongoose';

export interface IPayment extends Document {
    _id: string; // paymentId
    student: string; // Ref: Student
    amount: number;
    paymentType: "Purchased" | "Partial Refunded" | "Full Refunded";
    razorpayOrderId: string;
    razorpayPaymentId: string;
    razorpaySecretId: string;
    remarks: string;
    status: 'Active' | 'Inactive';
    createdBy: string;
    updatedBy: string;
    createdAt: Date;
    updatedAt: Date;
}

const PaymentSchema: Schema = new Schema({
    _id: { type: String, required: true },
    student: { type: String, required: true, ref: 'Student' },
    amount: { type: Number, required: true },
    paymentType: { type: String, enum: ['Purchased', 'Partial Refunded', 'Full Refunded'], required: true, default: 'Purchased' },
    razorpayOrderId: { type: String, required: true },
    razorpayPaymentId: { type: String, required: true },
    razorpaySecretId: { type: String, required: true },
    remarks: { type: String, required: true },
    status: { type: String, enum: ['Active', 'Inactive'], required: true, default: 'Active' },
    createdBy: { type: String, required: true },
    updatedBy: { type: String }
}, { timestamps: true });
 
// Pre-validate hook to auto-generate _id (paymentId) before validation
PaymentSchema.pre<IPayment>('validate', async function (next) {
    const payment = this;
    if (payment.isNew && !payment._id) {
        try {
            const lastPayment = await mongoose.model<IPayment>('Payment').findOne().sort({ createdAt: -1 });
            let newIdNumber = 1;
            if (lastPayment && lastPayment._id) {
                const lastIdNumber = parseInt(lastPayment._id.substring(2));
                newIdNumber = lastIdNumber + 1;
            }
            payment._id = `PY${newIdNumber.toString().padStart(10, '0')}`;
        } catch (err) {
            return next(err as CallbackError);
        }
    }
    next();
});

export default mongoose.model<IPayment>('Payment', PaymentSchema);