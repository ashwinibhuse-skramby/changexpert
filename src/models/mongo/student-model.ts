import mongoose, { Schema, Document, CallbackError } from 'mongoose';

export interface IStudent extends Document {
    _id: string;
    role: 'student';
    firstName: string;
    lastName: string;
    dateOfBirth: string;
    qualification: string;
    gender: 'Male' | 'Female';
    officialEmailId?: string;
    email?: string;
    emailPassword?: string;
    studentProfilePhoto?: string;
    mobileNumber: number;
    status: 'Active' | 'Inactive';
    createdBy: string;
    updatedBy: string;
    createdAt: Date;
    updatedAt: Date;
}

const studentSchema: Schema = new Schema(
    {
        _id: {type: String, required: true},
        role: {type: String, enum: ['student'],required: true,default: 'student'},
        firstName: {type: String},
        lastName: {type: String},
        dateOfBirth: {type: Date},
        qualification: {type: String},
        gender: {type: String,enum: ['Male', 'Female']},
        officialEmailId: {type: String},
        email: {type: String,required: true},
        emailPassword: {type: String,required: true},
        studentProfilePhoto:{type: String},
        mobileNumber:{type: Number},
        status: { type: String, enum: ['Active', 'Inactive'], required: true, default: 'Active' },
        createdBy: { type: String, required: true },
        updatedBy: { type: String }
    },
    { timestamps: true }
);

// Pre-validate hook to auto-generate _id (studentId) before validation
studentSchema.pre<IStudent>('validate', async function (next) {
    const student = this;
    if (student.isNew && !student._id) {
        try {
            const lastStudent = await mongoose.model<IStudent>('Student').findOne().sort({ createdAt: -1 });
            let newIdNumber = 1;
            if (lastStudent && lastStudent._id) {
                const lastIdNumber = parseInt(lastStudent._id.substring(2));
                newIdNumber = lastIdNumber + 1;
            }
            student._id = `ST${newIdNumber.toString().padStart(10, '0')}`;
            student.createdBy = student.createdBy ? student.createdBy : student._id;
        } catch (err) {
            return next(err as CallbackError);
        }
    }
    next();
});

// Pre-save middleware for validation
studentSchema.pre('save', async function(next) {
    const student: any = this;

    // Roles that require mobile only
    const requiredRoles = ['student'];

    if (requiredRoles.includes(student.role)) {
        if (!student.email) {
            return next(new Error('Email is required.'));
        }
    }

    // Check if email already exists
    if (student.email) {
        const emailExists = await mongoose.model<IStudent>('Student').findOne({ email: student.email });
        if (emailExists) {
            return next(new Error(`Student already exists with email: ${student.email}`));
        }
    }

    next();
});

export default mongoose.model<IStudent>('Student', studentSchema);
