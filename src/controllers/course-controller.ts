import { Request, Response } from 'express';
import CourseRepository from '../repositories/mongo/course-repository';
import { IUser } from '../types/user';

//  Create courses

export const createCourse = async (req: Request, res: Response) => {
    try {
        const userData: any = req.user as IUser;

        const files = req.files as { [fieldname: string]: Express.Multer.File[] };

        const courseImage = files?.['courseImage']?.[0]?.path || '';
        const courseSyllabus = files?.['courseSyllabus']?.[0]?.path || '';

        const newCourse = await CourseRepository.createCourse(
            { ...req.body, courseImage, courseSyllabus },
            userData
        );

        res.status(201).json(newCourse);
    } catch (error) {
        res.status(500).json({
            message: error instanceof Error ? error.message : error,
        });
    }
};



// Get all courses
export const findAllCourses = async (req: Request, res: Response) => {
    try {
        const courses = await CourseRepository.findAllCourses();
        res.status(200).json(courses);
    } catch (error) {
        if (error instanceof Error)
            res.status(404).json({ message: error.message });
        else
            res.status(404).json({ message: error });
    }
};

// Find course by course ID
export const findCourseById = async (req: Request, res: Response) => {
    try {
        const course = await CourseRepository.findCourseById(req.params.courseId);
        res.status(200).json(course);
    } catch (error) {
        if (error instanceof Error)
            res.status(404).json({ message: error.message });
        else
            res.status(404).json({ message: error });
    }
};


// Update course by course ID
export const updateCourseById = async (req: Request, res: Response) => {
    try {
        let userData: any = req.user as IUser;
        const updatedCourse = await CourseRepository.updateCourseById(req.params.courseId, req.body, userData);
        res.status(200).json(updatedCourse);
    } catch (error) {
        if (error instanceof Error)
            res.status(400).json({ message: error.message });
        else
            res.status(400).json({ message: error });
    }
};

// update course image by id  
export const updateCourseImage = async (req: Request, res: Response) => {
    try {
        let userData: any = req.user as IUser;
        const courseImage = req.file ? req.file.path : undefined;

        if (!courseImage) {
            return res.status(400).json({ message: "No image provided" });
        }

        const updatedCourse = await CourseRepository.updateCourseById(
            req.params.courseId,
            { courseImage },
            userData
        );

        res.status(200).json(updatedCourse);
    } catch (error) {
        res.status(400).json({
            message: error instanceof Error ? error.message : error,
        });
    }
};

// update course syllabus by id 

export const updateCourseSyllabus = async (req: Request, res: Response) => {
    try {
        let userData: any = req.user as IUser;
        const courseSyllabus = req.file ? req.file.path : undefined;

        if (!courseSyllabus) {
            return res.status(400).json({ message: "No syllabus PDF uploaded" });
        }

        const updatedCourse = await CourseRepository.updateCourseById(
            req.params.courseId,
            { courseSyllabus },
            userData
        );

        res.status(200).json(updatedCourse);
    } catch (error) {
        res.status(400).json({
            message: error instanceof Error ? error.message : error,
        });
    }
};




// Delete course by course ID
export const deleteCourseById = async (req: Request, res: Response) => {
    try {
        let userData: any = req.user as IUser;
        const deletedCourse = await CourseRepository.deleteCourseById(req.params.courseId, userData);
        res.status(200).json(deletedCourse);
    } catch (error) {
        if (error instanceof Error)
            res.status(404).json({ message: error.message });
        else
            res.status(404).json({ message: error });
    }
};

// Delete multiple courses by course ID
export const deleteMultipleCourseById = async (req: Request, res: Response) => {
    try {
        let userData: any = req.user as IUser;
        const deletedCourses = await CourseRepository.deleteMultipleCourseById(req.body.courseIds, userData);
        res.status(200).json(deletedCourses);
    } catch (error) {
        if (error instanceof Error)
            res.status(404).json({ message: error.message });
        else
            res.status(404).json({ message: error });
    }
};

// Get all deleted courses
export const findAllDeletedCourses = async (req: Request, res: Response) => {
    try {
        const courses = await CourseRepository.findAllCourses('Inactive');
        res.status(200).json(courses);
    } catch (error) {
        if (error instanceof Error)
            res.status(404).json({ message: error.message });
        else
            res.status(404).json({ message: error });
    }
};

// restore course by course ID
export const restoreCourseById = async (req: Request, res: Response) => {
    try {
        let userData: any = req.user as IUser;
        const restoredCourse = await CourseRepository.restoreCourseById(req.params.courseId, userData);
        res.status(200).json(restoredCourse);
    } catch (error) {
        if (error instanceof Error)
            res.status(400).json({ message: error.message });
        else
            res.status(400).json({ message: error });
    }
};


const CourseController = {
    createCourse,
    findAllCourses,
    findCourseById,
    updateCourseById,
    updateCourseImage,
    updateCourseSyllabus,
    deleteCourseById,
    deleteMultipleCourseById,
    findAllDeletedCourses,
    restoreCourseById
};

export default CourseController;