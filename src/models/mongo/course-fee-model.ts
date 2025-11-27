import mongoose, { Schema, Document, CallbackError } from 'mongoose';

export interface ICourseFee extends Document {
    _id: string;
    course: string; // Ref: Course
    feesType: 'WithPlacement'| 'WithoutPlacement' | 'Free';
    courseFees: number;
    refundCourseFeesInPercentage: number;
    status: 'Active' | 'Inactive';
    createdBy: string;
    updatedBy: string;
    createdAt: Date;
    updatedAt: Date;
}

const courseFeeSchema: Schema = new Schema({
    _id: {
        type: String,
        required: true
    },
    course: {
        type: String,
        required: true,
        ref: 'Course'
    },
    feesType: {
        type: String,
        enum: ['WithPlacement','WithoutPlacement', 'Free'],
        required: true,
        default: 'WithPlacement'
    },
    courseFees: {
        type: Number,
        required: true
    },
    refundCourseFeesInPercentage: {
        type: Number,
        required: true
    },
    status: { type: String, enum: ['Active', 'Inactive'], required: true, default: 'Active' },
    createdBy: { type: String, required: true },
    updatedBy: { type: String }
}, { timestamps: true });

// Pre-validate hook to auto-generate _id (courseFeeId) before validation
courseFeeSchema.pre<ICourseFee>('validate', async function (next) {
    const courseFee = this;
    if (courseFee.isNew && !courseFee._id) {
        try {
            const lastCourseFee = await mongoose.model<ICourseFee>('CourseFee').findOne().sort({ createdAt: -1 });
            let newIdNumber = 1;
            if (lastCourseFee && lastCourseFee._id) {
                const lastIdNumber = parseInt(lastCourseFee._id.substring(2));
                newIdNumber = lastIdNumber + 1;
            }
            courseFee._id = `CF${newIdNumber.toString().padStart(10, '0')}`;
        } catch (err) {
            return next(err as CallbackError);
        }
    }
    next();
});
export default mongoose.model<ICourseFee>('CourseFee', courseFeeSchema);
