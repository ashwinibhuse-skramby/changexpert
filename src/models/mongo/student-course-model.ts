import mongoose, { CallbackError, Document, Schema } from 'mongoose';

export interface IStudentCourse extends Document {
    _id: string; //studentCourseId
    student: string;
    course: string;
    courseFee: string;
    courseBatch: string;
    paymentType :'Full Pay' | 'Installment Pay' | 'Free';
    studentAdmissionDate: Date;
    status: string;
    createdBy: string;
    updatedBy: string;
    createdAt: Date;
    updatedAt: Date;
}

const StudentCourseSchema: Schema = new Schema({
    _id: { type: String, required: true },
    student: { type: String, required: true, ref: "Student" },
    course: { type: String, required: true, ref: "Course" },
    courseFee: { type: String, required: true, ref: "CourseFee" },
    courseBatch: { type: String, required: true, ref: "CourseBatch" },
    paymentType :{type: String, enum: [ 'Full Pay', 'Installment Pay', 'Free' ], required: false, default: 'Installment Pay'},
    studentAdmissionDate: { type: Date, required: true },
    status: { type: String, enum: ['Active', 'Inactive'], required: true, default: 'Active' },
    createdBy: { type: String, required: true },
    updatedBy: { type: String }
}, { timestamps: true });

// Pre-validate hook to auto-generate _id (studentCourseId) before validation
StudentCourseSchema.pre<IStudentCourse>('validate', async function (next) {
    const studentCourse = this;
    if (studentCourse.isNew && !studentCourse._id) {
        try {
            const lastStudentCourse = await mongoose.model<IStudentCourse>('StudentCourse').findOne().sort({ createdAt: -1 });
            let newIdNumber = 1;
            if (lastStudentCourse && lastStudentCourse._id) {
                const lastIdNumber = parseInt(lastStudentCourse._id.substring(2));
                newIdNumber = lastIdNumber + 1;
            }
            studentCourse._id = `SC${newIdNumber.toString().padStart(10, '0')}`;
        } catch (err) {
            return next(err as CallbackError);
        }
    }
    next();
});

export default mongoose.model<IStudentCourse>('StudentCourse', StudentCourseSchema);