import mongoose, { Schema, Document, CallbackError } from 'mongoose';

export interface IDemoEnquiry extends Document {
    _id: string;
    fullName: string;
    mobileNumber: number;
    email: string;
    interestedCourse: 'MERN Stack' | 'MEAN Stack' | 'Python Full Stack'
    status: 'Active' | 'Inactive';
    createdBy: string;
    updatedBy: string;
    createdAt: Date;
    updatedAt: Date;
}

const demoEnquirySchema: Schema = new Schema(
    {
        _id: { type: String, required: true },
        fullName: { type: String },
        email: { type: String },
        mobileNumber: { type: Number },
        interestedCourse: { type: String, enum: ['MERN Stack', 'MEAN Stack', 'Python Full Stack']},
        status: { type: String, enum: ['Active', 'Inactive'], required: true, default: 'Active' },
        createdBy: { type: String, required: true },
        updatedBy: { type: String }
    },
    { timestamps: true }
);

// Pre-validate hook to auto-generate _id (demoEnquiryId) before validation
demoEnquirySchema.pre<IDemoEnquiry>('validate', async function (next) {
    const demoEnquiry = this;
    if (demoEnquiry.isNew && !demoEnquiry._id) {
        try {
            const lastDemoEnquiry = await mongoose.model<IDemoEnquiry>('DemoEnquiry').findOne().sort({ createdAt: -1 });
            let newIdNumber = 1;
            if (lastDemoEnquiry && lastDemoEnquiry._id) {
                const lastIdNumber = parseInt(lastDemoEnquiry._id.substring(2));
                newIdNumber = lastIdNumber + 1;
            }
            demoEnquiry._id = `ED${newIdNumber.toString().padStart(10, '0')}`;
            demoEnquiry.createdBy = demoEnquiry.createdBy ? demoEnquiry.createdBy : demoEnquiry._id;
        } catch (err) {
            return next(err as CallbackError);
        }
    }
    next();
});

// Pre-save middleware for validation
demoEnquirySchema.pre('save', async function (next) {
    const demoEnquiry: any = this;

    // Roles that require mobile only
    const requiredRoles = ['demoEnquiry'];

    if (requiredRoles.includes(demoEnquiry.role)) {
        if (!demoEnquiry.email) {
            return next(new Error('Email is required.'));
        }
    }

    // Check if email already exists
    if (demoEnquiry.email) {
        const emailExists = await mongoose.model<IDemoEnquiry>('DemoEnquiry').findOne({ email: demoEnquiry.email });
        if (emailExists) {
            return next(new Error(`DemoEnquiry already exists with email: ${demoEnquiry.email}`));
        }
    }

    next();
});

export default mongoose.model<IDemoEnquiry>('DemoEnquiry', demoEnquirySchema);
