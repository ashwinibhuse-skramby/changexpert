import { Request, Response } from 'express';
import StudentRepository from '../repositories/mongo/student-repository';
import Student from '../models/mongo/student-model';


const signup = async (req: Request, res: Response) => {
    try {
        const response = await StudentRepository.signup(req.body);
        res.status(201).json(response);
    } catch (error) {
        if (error instanceof Error)
            res.status(500).json({ error: error.message });
        else
            res.status(500).json({ error: error });
    }
}

const signin = async (req: Request, res: Response) => {
    try {
        const response = await StudentRepository.signin(req.body);
        res.status(200).json(response);
    } catch (error) {
        if (error instanceof Error)
            res.status(500).json({ error: error.message });
        else
            res.status(500).json({ error: error });
    }
}

const refresh = async (req: Request, res: Response) => {
    try {
        const response = await StudentRepository.refresh(req.body);
        res.status(200).json(response);
    } catch (error) {
        if (error instanceof Error)
            res.status(500).json({ error: error.message });
        else
            res.status(500).json({ error: error });
    }
}

const refreshWithMobile = async (req: Request, res: Response) => {
    try {
        const response = await StudentRepository.refresh(req.body);
        res.status(200).json(response);
    } catch (error) {
        if (error instanceof Error)
            res.status(500).json({ error: error.message });
        else
            res.status(500).json({ error: error });
    }
}

const findAllStudents = async (req: Request, res: Response) => {
    try {
        const response = await StudentRepository.findAllStudents();
        if (response.error) {
            return res.status(404).json(response);
        }
        res.status(200).json(response);
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
};


const findStudentById = async (req: Request, res: Response) => {
    try {
        const studentId = req.params.studentId;
        const response = await StudentRepository.findStudentProfileById(studentId);

        if (response.error) {
            return res.status(404).json(response);
        }

        res.status(200).json(response);
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
};

const updateStudentProfilePhoto = async (req: Request, res: Response) => {
    try {
        const studentId = req.params.studentId;
        const profilePhoto = req.file ? req.file.path : '';

        if (!profilePhoto) {
            return res.status(400).json({ message: 'No profile photo uploaded' });
        }

        const result = await StudentRepository.updateStudentProfilePhoto(studentId, profilePhoto);
                            

        if (result.error) {
            return res.status(404).json({result});
        }

        res.status(200).json({result});
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
};




const StudentController = {
    signup,
    signin,
    refresh,
    refreshWithMobile,
    findAllStudents,
    findStudentById,
    updateStudentProfilePhoto,
}

export default StudentController;