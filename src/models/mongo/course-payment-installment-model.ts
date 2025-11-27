import mongoose, { CallbackError, Document, Schema } from 'mongoose';

export interface ICoursePaymentInstallment extends Document {
    _id: string; //coursePaymentInstallmentId
    studentCourse: string; // Ref: Student
    payment?: string; // Ref: Payment
    transactionType: 'Purchased' | 'Refunded';
    payableDate: Date;
    payableAmount: Number;
    paymentStatus: 'Unpaid'| 'Paid';
    paidDate?: Date;
    status: string;
    createdBy: string;
    updatedBy: string;
    createdAt: Date;
    updatedAt: Date;
}

const CoursePaymentInstallmentSchema: Schema = new Schema({
    _id: { type: String, required: true },
    studentCourse: { type: String, required: true, ref: 'StudentCourse' },
    payment: { type: String, ref: 'Payment' },
    transactionType: { type: String, enum: ['Purchased', 'Refunded'], required: true, default: 'Purchased' },
    payableDate: { type: Date, required: true },
    payableAmount: { type: Number, required: true },
    paymentStatus: { type: String, enum: ['Unpaid', 'Paid'], required: true, default: 'Unpaid' },
    paidDate: { type: Date },
    status: { type: String, enum: ['Active', 'Inactive'], required: true, default: 'Active' },
    createdBy: { type: String, required: true },
    updatedBy: { type: String }
}, { timestamps: true });

// Pre-validate hook to auto-generate _id (coursePaymentInstallmentId) before validation
CoursePaymentInstallmentSchema.pre<ICoursePaymentInstallment>('validate', async function (next) {
    const coursePaymentInstallment = this;
    if (coursePaymentInstallment.isNew && !coursePaymentInstallment._id) {
        try {
            const lastCoursePaymentInstallment = await mongoose.model<ICoursePaymentInstallment>('CoursePaymentInstallment').findOne().sort({ createdAt: -1 });
            let newIdNumber = 1;
            if (lastCoursePaymentInstallment && lastCoursePaymentInstallment._id) {
                const lastIdNumber = parseInt(lastCoursePaymentInstallment._id.substring(3));
                newIdNumber = lastIdNumber + 1;
            }
            coursePaymentInstallment._id = `CPI${newIdNumber.toString().padStart(10, '0')}`;
        } catch (err) {
            return next(err as CallbackError);
        }
    }
    next();
});
 
export default mongoose.model<ICoursePaymentInstallment>('CoursePaymentInstallment', CoursePaymentInstallmentSchema);