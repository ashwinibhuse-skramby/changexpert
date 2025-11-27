import bcrypt from 'bcrypt';
import dotenv from 'dotenv';
import Student, { IStudent } from '../../models/mongo/student-model';
import { generateAccessToken, generateRefreshToken, verifyRefreshToken } from '../../utils/jwt-util';
import { IUser } from '../../types/user';

dotenv.config();

const saltRounds = 10;

export const signup = async (signupData: any) => {
    const { role, ...rest } = signupData;
    try {
        const hashedPassword = await bcrypt.hash(rest.emailPassword, saltRounds);

        const newUser = new Student({
            ...rest,
            role,
            emailPassword: hashedPassword,
        });

        await newUser.save();
        return {
            error: false,
            message: `${role} registered successfully.`
        };
    } catch (error: any) {
        if (error instanceof Error) {
            return {
                error: true,
                message: error.message
            }
        } else {
            console.log("error", error)
            return {
                error: true,
                message: "Something went wrong"
            }
        }
    }
};

export const signin = async (signinData: any) => {
    const { role, email, password } = signinData;

    try {
        const user = await Student.findOne({ email });

        if (!user) return { error: true, message: 'User not found.' };

        const isMatch = await bcrypt.compare(password, user.emailPassword || '');
        if (!isMatch) return { error: true, message: 'Invalid credentials.' };

        const payload = {
            userId: user._id,
            role: user.role,
            email: user.email,
            mobileNumber: user.mobileNumber
        };

        const accessToken = generateAccessToken(payload);
        const refreshToken = generateRefreshToken(payload);

        return {
            error: false,
            message: `${role} logged-in successfully.`,
            data: {
                accessToken,
                refreshToken
            }
        };
    } catch (error: any) {
        if (error instanceof Error) {
            return {
                error: true,
                message: error.message
            }
        } else {
            console.log("error", error)
            return {
                error: true,
                message: "Something went wrong"
            }
        }
    }
};

export const refresh = (refreshData: any) => {
    const { refreshToken } = refreshData;
    if (!refreshToken) return { error: true, message: 'Refresh token required.' };

    try {
        const userData: any = verifyRefreshToken(refreshToken) as {
            userId: string;
            email: string;
            role: string;
            iat?: number;
            exp?: number;
        };
        const payload = {
            userId: userData.userId,
            email: userData.email,
            role: userData.role
        };
        const accessToken = generateAccessToken(payload);
        return {
            error: false,
            message: 'Token refreshed',
            data: {
                accessToken
            }
        };
    } catch (err: any) {
        console.log(err)
        return {
            error: true,
            message: 'Invalid refresh token.'
        };
    }
};


export const refreshWithMobile = (refreshData: any) => {
    const { refreshToken } = refreshData;
    if (!refreshToken) return { error: true, message: 'Refresh token required.' };

    try {
        const userData: any = verifyRefreshToken(refreshToken) as {
            userId: string;
            mobileNumber: number;
            role: string;
            iat?: number;
            exp?: number;
        };
        const payload = {
            userId: userData.userId,
            mobileNumber: userData.mobileNumber,
            role: userData.role
        };
        const accessToken = generateAccessToken(payload);
        return {
            error: false,
            message: 'Token refreshed',
            data: {
                accessToken
            }
        };
    } catch (err: any) {
        console.log(err)
        return {
            error: true,
            message: 'Invalid refresh token.'
        };
    }
};



export const findAllStudents = async () => {
    try {
        const students = await Student.find({ status: 'Active' }).select(
            '-__v -createdAt -updatedAt -createdBy -updatedBy -emailPassword'
        );

        return {
            error: false,
            message: 'All students fetched successfully',
            data: students,
        };
    } catch (error: any) {
        return {
            error: true,
            message: error instanceof Error ? error.message : 'Something went wrong',
        };
    }
};



export const findStudentProfileById = async (studentId: string, status?: string) => {
    try {
        status = status || "Active";
        const student = await Student.findOne({ _id: studentId, status })
            .select('-__v -createdAt -updatedAt -createdBy -updatedBy -emailPassword');

        if (!student) {
            return {
                error: true,
                message: "No student found"
            }
        }

        return {
            error: false,
            message: 'Student profile fetched successfully',
            data: {
                student: student || {}
            }
        };
    } catch (error) {
        if (error instanceof Error) {
            return {
                error: true,
                message: error.message
            }
        } else {
            console.log("error", error)
            return {
                error: true,
                message: "Something went wrong"
            }
        }
    }
};

export const updateStudentProfileById = async (studentId: string, studentData: Partial<IStudent>, userData: IUser) => {
    try {
        studentData['updatedBy'] = userData.userId;
        const updatedStudent = await Student.findOneAndUpdate({ _id: studentId, status: 'Active' }, { $set: studentData }, { new: true })
                                            .select('-__v -createdAt -updatedAt -createdBy -updatedBy -emailPassword');
        if (!updatedStudent) {
            return {
                error: true,
                message: "Student not updated"
            }
        }

        return {
            error: false,
            message: 'Student profile updated successfully',
            data: {
                student: updatedStudent || {}
            }
        };
    } catch (error) {
        if (error instanceof Error) {
            return {
                error: true,
                message: error.message
            }
        } else {
            console.log("error", error)
            return {
                error: true,
                message: "Something went wrong"
            }
        }
    }
};


export const updateStudentProfilePhoto = async (studentId: string, profilePhotoPath: string) => {
    try {
        const updatedStudent = await Student.findByIdAndUpdate(
            studentId,
            { studentProfilePhoto: profilePhotoPath },
            { new: true }
        );

        if (!updatedStudent) {
            return {
                error: true,
                message: "Student not found"
            };
        }

        return {
            error: false,
            message: "Student profile photo updated successfully",
            data: updatedStudent
        };
    } catch (error: any) {
        return {
            error: true,
            message: error.message || "Something went wrong"
        };
    }
};


const StudentRepository = {
    signup,
    signin,
    refresh,
    findAllStudents,
    findStudentProfileById,
    updateStudentProfileById,
    updateStudentProfilePhoto
}

export default StudentRepository;
