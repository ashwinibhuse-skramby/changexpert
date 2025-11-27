import mongoose, { Schema, Document, CallbackError } from 'mongoose';

export interface ICourse extends Document {
    _id: string; //courseId
    courseName: string;
    courseDescription: string;
    courseSyllabus: string;
    courseDuration: string;
    placementDuration: string;
    courseImage: string;
    courseMode: "online" | "offline";
    grossFees: number;
    netFees: number;
    discount: number;
    courseType: "WithPlacement" | "WithoutPlacement",
    status: 'Active' | 'Inactive';
    createdBy: string;
    updatedBy: string;
    createdAt: Date;
    updatedAt: Date;
}


const courseSchema: Schema = new Schema({
    _id: { type: String, required: true },
    courseName: { type: String, required: true },
    courseDescription: { type: String, required: true },
    courseSyllabus: { type: String, required: true },
    courseDuration: { type: String, required: true },
    placementDuration: { type: String, required: true },
    courseImage: { type: String },
    courseMode: { type: String, enum: ['online', 'offline'], required: true, default: 'online' },
    grossFees: {type: Number , required: true},
    netFees: {type: Number , required: true},
    discount: {type: Number , required: true},
    courseType: { type: String, enum: ['WithPlacement', 'WithoutPlacement'], required: true, default: 'WithoutPlacement' },
    status: { type: String, enum: ['Active', 'Inactive'], required: true, default: 'Active' },
    createdBy: { type: String, required: true },
    updatedBy: { type: String }
}, { timestamps: true });

// Pre-validate hook to auto-generate _id (courseId) before validation
courseSchema.pre<ICourse>('validate', async function (next) {
    const course = this;
    if (course.isNew && !course._id) {
        try {
            const lastCourse = await mongoose.model<ICourse>('Course').findOne().sort({ createdAt: -1 });
            let newIdNumber = 1;
            if (lastCourse && lastCourse._id) {
                const lastIdNumber = parseInt(lastCourse._id.substring(2));
                newIdNumber = lastIdNumber + 1;
            }
            course._id = `CO${newIdNumber.toString().padStart(10, '0')}`;
        } catch (err) {
            return next(err as CallbackError);
        }
    }
    next();
});

export default mongoose.model<ICourse>('Course', courseSchema);
