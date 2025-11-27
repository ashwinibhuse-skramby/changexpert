import { Request, Response } from 'express';
import CourseFeeRepository from '../repositories/mongo/course-fee-repository';
import { IUser } from '../types/user';

// Create courseFees
export const createCourseFee = async (req: Request, res: Response) => {
    try {
        let userData: any = req.user as IUser;
        const newCourseFee = await CourseFeeRepository.createCourseFee(req.body, userData);
        res.status(201).json(newCourseFee);
    } catch (error) {
      if(error instanceof Error)
        res.status(500).json({ error: true, message: error.message });
      else
        res.status(500).json({ error: true, message: error });
    }
};

// Get all courseFees
export const findAllCourseFees = async (req: Request, res: Response) => {
    try {
      const courseFees = await CourseFeeRepository.findAllCourseFees();
      res.status(200).json(courseFees);
    } catch (error) {
        if(error instanceof Error)
            res.status(404).json({ error: true, message: error.message });
        else
            res.status(404).json({ error: true, message: error });
    }
};

// Find courseFee by courseFee ID
export const findCourseFeeById = async (req: Request, res: Response) => {
    try {
        const courseFee = await CourseFeeRepository.findCourseFeeById(req.params.courseFeeId);
        res.status(200).json(courseFee);
    } catch (error) {
        if(error instanceof Error)
            res.status(404).json({ error: true, message: error.message });
        else
            res.status(404).json({ error: true, message: error });
    }
};

// Update courseFee by courseFee ID
export const updateCourseFeeById = async (req: Request, res: Response) => {
    try {
        let userData: any = req.user as IUser;
        const updatedCourseFee = await CourseFeeRepository.updateCourseFeeById(req.params.courseFeeId, req.body, userData);
        res.status(200).json(updatedCourseFee);
    } catch (error) {
        if(error instanceof Error)
            res.status(400).json({ error: true, message: error.message });
        else
            res.status(400).json({ error: true, message: error });
    }
};

// Delete courseFee by courseFee ID
export const deleteCourseFeeById = async (req: Request, res: Response) => {
    try {
        let userData: any = req.user as IUser;
        const deletedCourseFee = await CourseFeeRepository.deleteCourseFeeById(req.params.courseFeeId, userData);
        res.status(200).json(deletedCourseFee);
    } catch (error) {
        if(error instanceof Error)
            res.status(404).json({ error: true, message: error.message });
        else
            res.status(404).json({ error: true, message: error });
    }
};

// Delete multiple courseFees by courseFee ID
export const deleteMultipleCourseFeeById = async (req: Request, res: Response) => {
    try {
        let userData: any = req.user as IUser;
        const deletedCourseFees = await CourseFeeRepository.deleteMultipleCourseFeeById(req.body.courseFeeIds, userData);
        res.status(200).json(deletedCourseFees);
    } catch (error) {
        if(error instanceof Error)
            res.status(404).json({ error: true, message: error.message });
        else
            res.status(404).json({ error: true, message: error });
    }
};

// Get all deleted courseFees
export const findAllDeletedCourseFees = async (req: Request, res: Response) => {
    try {
      const courseFees = await CourseFeeRepository.findAllCourseFees('Inactive');
      res.status(200).json(courseFees);
    } catch (error) {
        if(error instanceof Error)
            res.status(404).json({ error: true, message: error.message });
        else
            res.status(404).json({ error: true, message: error });
    }
};

// restore courseFee by courseFee ID
export const restoreCourseFeeById = async (req: Request, res: Response) => {
    try {
        let userData: any = req.user as IUser;
        const restoredCourseFee = await CourseFeeRepository.restoreCourseFeeById(req.params.courseFeeId, userData);
        res.status(200).json(restoredCourseFee);
    } catch (error) {
        if(error instanceof Error)
            res.status(400).json({ error: true, message: error.message });
        else
            res.status(400).json({ error: true, message: error });
    }
};

// Get all courseFees
export const findAllCourseFeesByCourseId = async (req: Request, res: Response) => {
    try {
      const courseFees = await CourseFeeRepository.findAllCourseFeesByCourseId(req.params.courseId);
      res.status(200).json(courseFees);
    } catch (error) {
        if(error instanceof Error)
            res.status(404).json({ error: true, message: error.message });
        else
            res.status(404).json({ error: true, message: error });
    }
};

const CourseFeeController = {
    createCourseFee,
    findAllCourseFees,
    findCourseFeeById,
    updateCourseFeeById,
    deleteCourseFeeById,
    deleteMultipleCourseFeeById,
    findAllDeletedCourseFees,
    restoreCourseFeeById,

    findAllCourseFeesByCourseId
  };
  
  export default CourseFeeController;