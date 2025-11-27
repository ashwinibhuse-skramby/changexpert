import { Request, Response } from 'express';
import StudentRepository from '../repositories/mongo/student-repository';
import { IUser } from '../types/user';
import StudentCourseRepository from '../repositories/mongo/student-course-repository';

// Get student profile
export const findStudentProfileById = async (req: Request, res: Response) => {
    try {
      let userData: any = req.user as IUser;
      const student = await StudentRepository.findStudentProfileById(userData.userId);
      res.status(200).json(student);
    } catch (error) {
        if(error instanceof Error)
            res.status(404).json({ message: error.message });
        else
            res.status(404).json({ message: error });
    }
};

// Update student profile
export const updateStudentProfileById = async (req: Request, res: Response) => {
    try {
      let userData: any = req.user as IUser;

      let fieldsUpdatable = [ "firstName", "lastName", "dateOfBirth", "qualification", "gender", "mobileNumber" ]

      let studentData: any = {}
      for( let fieldName of fieldsUpdatable ) {
        if(req.body[fieldName]) {
            studentData[fieldName] = req.body[fieldName];
        }
      }

      const student = await StudentRepository.updateStudentProfileById(userData.userId, studentData, userData);
      res.status(200).json(student);
    } catch (error) {
        if(error instanceof Error)
            res.status(404).json({ message: error.message });
        else
            res.status(404).json({ message: error });
    }
};

// Get student profile
export const findAllStudentCoursesByStudentId = async (req: Request, res: Response) => {
    try {
      let userData: any = req.user as IUser;
      const studentCourses = await StudentCourseRepository.findAllStudentCoursesByStudentId(userData.userId);
      res.status(200).json(studentCourses);
    } catch (error) {
        if(error instanceof Error)
            res.status(404).json({ message: error.message });
        else
            res.status(404).json({ message: error });
    }
};

// Get student profile
export const findStudentCourseByStudentCourseId = async (req: Request, res: Response) => {
    try {
      const studentCourse = await StudentCourseRepository.findStudentCourseByStudentCourseId(req.params.studentCourseId);
      res.status(200).json(studentCourse);
    } catch (error) {
        if(error instanceof Error)
            res.status(404).json({ message: error.message });
        else
            res.status(404).json({ message: error });
    }
};

const StudentDashboardController = {
    findStudentProfileById,
    updateStudentProfileById,
    findAllStudentCoursesByStudentId,
    findStudentCourseByStudentCourseId,
};
  
export default StudentDashboardController;