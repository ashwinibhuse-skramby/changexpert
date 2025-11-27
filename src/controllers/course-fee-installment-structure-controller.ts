import { Request, Response } from 'express';
import CourseFeeInstallmentStructureRepository from '../repositories/mongo/course-fee-installment-structure-repository';
import { IUser } from '../types/user';

// Create courseFees
export const createCourseFeeInstallmentStructure = async (req: Request, res: Response) => {
    try {
        let userData: any = req.user as IUser;
        const newCourseFeeInstallmentStructure = await CourseFeeInstallmentStructureRepository.createCourseFeeInstallmentStructure(req.body, userData);
        res.status(201).json(newCourseFeeInstallmentStructure);
    } catch (error) {
      if(error instanceof Error)
        res.status(500).json({ error: true, message: error.message });
      else
        res.status(500).json({ error: true, message: error });
    }
};

// Get all courseFees
export const findAllCourseFeeInstallmentStructures = async (req: Request, res: Response) => {
    try {
      const courseFees = await CourseFeeInstallmentStructureRepository.findAllCourseFeeInstallmentStructures();
      res.status(200).json(courseFees);
    } catch (error) {
        if(error instanceof Error)
            res.status(404).json({ error: true, message: error.message });
        else
            res.status(404).json({ error: true, message: error });
    }
};

// Find courseFee by courseFee ID
export const findCourseFeeInstallmentStructureById = async (req: Request, res: Response) => {
    try {
        const courseFee = await CourseFeeInstallmentStructureRepository.findCourseFeeInstallmentStructureById(req.params.courseFeeInstallmentStructureId);
        res.status(200).json(courseFee);
    } catch (error) {
        if(error instanceof Error)
            res.status(404).json({ error: true, message: error.message });
        else
            res.status(404).json({ error: true, message: error });
    }
};

// Update courseFee by courseFee ID
export const updateCourseFeeInstallmentStructureById = async (req: Request, res: Response) => {
    try {
        let userData: any = req.user as IUser;
        const updatedCourseFeeInstallmentStructure = await CourseFeeInstallmentStructureRepository.updateCourseFeeInstallmentStructureById(req.params.courseFeeInstallmentStructureId, req.body, userData);
        res.status(200).json(updatedCourseFeeInstallmentStructure);
    } catch (error) {
        if(error instanceof Error)
            res.status(400).json({ error: true, message: error.message });
        else
            res.status(400).json({ error: true, message: error });
    }
};

// Delete courseFee by courseFee ID
export const deleteCourseFeeInstallmentStructureById = async (req: Request, res: Response) => {
    try {
        let userData: any = req.user as IUser;
        const deletedCourseFeeInstallmentStructure = await CourseFeeInstallmentStructureRepository.deleteCourseFeeInstallmentStructureById(req.params.courseFeeInstallmentStructureId, userData);
        res.status(200).json(deletedCourseFeeInstallmentStructure);
    } catch (error) {
        if(error instanceof Error)
            res.status(404).json({ error: true, message: error.message });
        else
            res.status(404).json({ error: true, message: error });
    }
};

// Delete multiple courseFees by courseFee ID
export const deleteMultipleCourseFeeInstallmentStructureById = async (req: Request, res: Response) => {
    try {
        let userData: any = req.user as IUser;
        const deletedCourseFeeInstallmentStructures = await CourseFeeInstallmentStructureRepository.deleteMultipleCourseFeeInstallmentStructureById(req.body.courseFeeIds, userData);
        res.status(200).json(deletedCourseFeeInstallmentStructures);
    } catch (error) {
        if(error instanceof Error)
            res.status(404).json({ error: true, message: error.message });
        else
            res.status(404).json({ error: true, message: error });
    }
};

// Get all deleted courseFees
export const findAllDeletedCourseFeeInstallmentStructures = async (req: Request, res: Response) => {
    try {
      const courseFees = await CourseFeeInstallmentStructureRepository.findAllCourseFeeInstallmentStructures('Inactive');
      res.status(200).json(courseFees);
    } catch (error) {
        if(error instanceof Error)
            res.status(404).json({ error: true, message: error.message });
        else
            res.status(404).json({ error: true, message: error });
    }
};

// restore courseFee by courseFee ID
export const restoreCourseFeeInstallmentStructureById = async (req: Request, res: Response) => {
    try {
        let userData: any = req.user as IUser;
        const restoredCourseFeeInstallmentStructure = await CourseFeeInstallmentStructureRepository.restoreCourseFeeInstallmentStructureById(req.params.courseFeeInstallmentStructureId, userData);
        res.status(200).json(restoredCourseFeeInstallmentStructure);
    } catch (error) {
        if(error instanceof Error)
            res.status(400).json({ error: true, message: error.message });
        else
            res.status(400).json({ error: true, message: error });
    }
};

const CourseFeeInstallmentStructureController = {
    createCourseFeeInstallmentStructure,
    findAllCourseFeeInstallmentStructures,
    findCourseFeeInstallmentStructureById,
    updateCourseFeeInstallmentStructureById,
    deleteCourseFeeInstallmentStructureById,
    deleteMultipleCourseFeeInstallmentStructureById,
    findAllDeletedCourseFeeInstallmentStructures,
    restoreCourseFeeInstallmentStructureById
};

export default CourseFeeInstallmentStructureController;