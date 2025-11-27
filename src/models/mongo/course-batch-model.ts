import mongoose, { Schema, Document, CallbackError } from 'mongoose';

export interface ICourseBatch extends Document {
    _id: string;
    course: string;
    trainer: string;
    batchType: 'Weekdays' | 'Weekends';
    batchAdmissionStartDate: Date;
    batchAdmissionEndDate: Date;
    batchStartDate: Date;
    batchEndDate: Date;
    batchStartTime: string;
    batchEndTime: string;
    batchDescription: string;
    courseBatchImage: string;
    status: 'Active' | 'Inactive';
    createdBy: string;
    updatedBy: string;
    createdAt: Date;
    updatedAt: Date;
}

const CourseBatchSchema: Schema = new Schema({
    _id: { type: String, required: true },
    course: { type: String, required: true, ref: 'Course' },
    trainer: { type: String, required: true, ref: 'Employee' },
    batchType: { type: String, enum: ['Weekdays', 'Weekends'], required: true },
    batchAdmissionStartDate: { type: Date, required: true },
    batchAdmissionEndDate: { type: Date, required: true },
    batchStartDate: { type: Date, required: true },
    batchEndDate: { type: Date, required: true },
    batchStartTime: { type: String, required: true }, 
    batchEndTime: { type: String, required: true }, 
    courseBatchImage: { type: String },
    status: { type: String, enum: ['Active', 'Inactive'], required: true, default: 'Active' },
    createdBy: { type: String, required: true },
    updatedBy: { type: String }
}, { timestamps: true });

// Pre-validate hook to auto-generate _id (courseBatchId) before validation
CourseBatchSchema.pre<ICourseBatch>('validate', async function (next) {
    const courseBatch = this;
    if (courseBatch.isNew && !courseBatch._id) {
        try {
            const lastCourseBatch = await mongoose.model<ICourseBatch>('CourseBatch').findOne().sort({ createdAt: -1 });
            let newIdNumber = 1;
            if (lastCourseBatch && lastCourseBatch._id) {
                const lastIdNumber = parseInt(lastCourseBatch._id.substring(2));
                newIdNumber = lastIdNumber + 1;
            }
            courseBatch._id = `CB${newIdNumber.toString().padStart(10, '0')}`;
        } catch (err) {
            return next(err as CallbackError);
        }
    }
    next();
});
 
export default mongoose.model<ICourseBatch>('CourseBatch', CourseBatchSchema);