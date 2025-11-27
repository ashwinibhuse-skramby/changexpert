import mongoose, { Schema, Document, CallbackError } from 'mongoose';

export interface IEnquiry extends Document {
    _id: string;
    fullName: string;
    highestQualification : string;
    passoutYear : string;
    experience: string;
    email: string;
    mobileNumber: number;
    course: string;
    location: string;
    heardFrom: string;
    enquiryNote: string;
    status: 'Active' | 'Inactive';
    createdBy: string;
    updatedBy: string;
    createdAt: Date;
    updatedAt: Date;
}

const enquirySchema: Schema = new Schema(
    {
        _id: { type: String, required: true },
        fullName: { type: String },
        highestQualification : { type: String },
        passoutYear : { type: String },
        experience: { type: String },
        email: { type: String },
        mobileNumber: { type: Number },
        course: { type: String },
        location :{ type: String },
        heardFrom: { type: String },
        enquiryNote: { type: String },
        status: { type: String, enum: ['Active', 'Inactive'], required: true, default: 'Active' },
        createdBy: { type: String, required: true },
        updatedBy: { type: String }
    },
    { timestamps: true }
);

// Pre-validate hook to auto-generate _id (enquiryId) before validation
enquirySchema.pre<IEnquiry>('validate', async function (next) {
    const enquiry = this;
    if (enquiry.isNew && !enquiry._id) {
        try {
            const lastEnquiry = await mongoose.model<IEnquiry>('Enquiry').findOne().sort({ createdAt: -1 });
            let newIdNumber = 1;
            if (lastEnquiry && lastEnquiry._id) {
                const lastIdNumber = parseInt(lastEnquiry._id.substring(2));
                newIdNumber = lastIdNumber + 1;
            }
            enquiry._id = `EQ${newIdNumber.toString().padStart(10, '0')}`;
            enquiry.createdBy = enquiry.createdBy ? enquiry.createdBy : enquiry._id;
        } catch (err) {
            return next(err as CallbackError);
        }
    }
    next();
});

// Pre-save middleware for validation
enquirySchema.pre('save', async function (next) {
    const enquiry: any = this;

    // Roles that require mobile only
    const requiredRoles = ['enquiry'];

    if (requiredRoles.includes(enquiry.role)) {
        if (!enquiry.email) {
            return next(new Error('Email is required.'));
        }
    }

    // Check if email already exists
    if (enquiry.email) {
        const emailExists = await mongoose.model<IEnquiry>('Enquiry').findOne({ email: enquiry.email });
        if (emailExists) {
            return next(new Error(`Enquiry already exists with email: ${enquiry.email}`));
        }
    }

    next();
});

export default mongoose.model<IEnquiry>('Enquiry', enquirySchema);
