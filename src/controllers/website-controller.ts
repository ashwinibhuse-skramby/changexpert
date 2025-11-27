import { Request, Response } from 'express';
import CourseBatchRepository from '../repositories/mongo/course-batch-repository';
import CourseRepository from '../repositories/mongo/course-repository';

// Get all course batches
export const findAllCourseBatchesForWeb = async (req: Request, res: Response) => {
    try {
      const courseBatchs = await CourseBatchRepository.findAllCourseBatchesForWeb();
      res.status(200).json(courseBatchs);
    } catch (error) {
        if(error instanceof Error)
            res.status(404).json({ message: error.message });
        else
            res.status(404).json({ message: error });
    }
};

// Get all courses
export const findAllCoursesForWeb = async (req: Request, res: Response) => {
    try {
      const courseBatchs = await CourseRepository.findAllCoursesForWeb();
      res.status(200).json(courseBatchs);
    } catch (error) {
        if(error instanceof Error)
            res.status(404).json({ message: error.message });
        else
            res.status(404).json({ message: error });
    }
};

// Get all courses
export const findCourseByIdForWeb = async (req: Request, res: Response) => {
    try {
      const courseBatchs = await CourseRepository.findCourseByIdForWeb(req.params.courseId);
      res.status(200).json(courseBatchs);
    } catch (error) {
        if(error instanceof Error)
            res.status(404).json({ message: error.message });
        else
            res.status(404).json({ message: error });
    }
};

// Get all course batches
export const findAllCourseBatchesByCourseIdForWeb = async (req: Request, res: Response) => {
    try {
      const courseBatchs = await CourseBatchRepository.findAllCourseBatchesByCourseIdForWeb(req.params.courseId);
      res.status(200).json(courseBatchs);
    } catch (error) {
        if(error instanceof Error)
            res.status(404).json({ message: error.message });
        else
            res.status(404).json({ message: error });
    }
};

// Get all course batch by courseBatchId
export const findCourseBatchByIdForWeb = async (req: Request, res: Response) => {
    try {
      const courseBatchs = await CourseBatchRepository.findCourseBatchByIdForWeb(req.params.courseBatchId);
      res.status(200).json(courseBatchs);
    } catch (error) {
        if(error instanceof Error)
            res.status(404).json({ message: error.message });
        else
            res.status(404).json({ message: error });
    }
};

const WebsiteController = {
    findAllCourseBatchesForWeb,
    findAllCoursesForWeb,
    findCourseByIdForWeb,
    findAllCourseBatchesByCourseIdForWeb,
    findCourseBatchByIdForWeb,
  };
  
  export default WebsiteController;