import mongoose, { Schema, Document, CallbackError } from 'mongoose';

export interface ICourseFeeInstallmentStructure extends Document {
    _id: string;
    course: string; // Ref: Course
    courseFee: string;
    courseFeesInstallments: number[];
    status: 'Active' | 'Inactive';
    createdBy: string;
    updatedBy: string;
    createdAt: Date;
    updatedAt: Date;
}

const CourseFeeInstallmentStructureSchema: Schema = new Schema({
    _id: { type: String, required: true },
    course: { type: String, required: true, ref: 'Course' },
    courseFee: { type: String, required: true, ref: 'CourseFee' },
    courseFeesInstallments: [{ type: Number, required: true }],
    status: { type: String, enum: ['Active', 'Inactive'], required: true, default: 'Active' },
    createdBy: { type: String, required: true },
    updatedBy: { type: String }
}, { timestamps: true });

// Pre-validate hook to auto-generate _id (CourseFeeInstallmentStructureId) before validation
CourseFeeInstallmentStructureSchema.pre<ICourseFeeInstallmentStructure>('validate', async function (next) {
    const CourseFeeInstallmentStructure = this;
    if (CourseFeeInstallmentStructure.isNew && !CourseFeeInstallmentStructure._id) {
        try {
            const lastCourseFeeInstallmentStructure = await mongoose.model<ICourseFeeInstallmentStructure>('CourseFeeInstallmentStructure').findOne().sort({ createdAt: -1 });
            let newIdNumber = 1;
            if (lastCourseFeeInstallmentStructure && lastCourseFeeInstallmentStructure._id) {
                const lastIdNumber = parseInt(lastCourseFeeInstallmentStructure._id.substring(3));
                newIdNumber = lastIdNumber + 1;
            }
            CourseFeeInstallmentStructure._id = `CFI${newIdNumber.toString().padStart(10, '0')}`;
        } catch (err) {
            return next(err as CallbackError);
        }
    }
    next();
});
export default mongoose.model<ICourseFeeInstallmentStructure>('CourseFeeInstallmentStructure', CourseFeeInstallmentStructureSchema);
