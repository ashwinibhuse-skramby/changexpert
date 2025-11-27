import { Request, Response } from 'express';
import CourseBatchRepository from '../repositories/mongo/course-batch-repository';
import { IUser } from '../types/user';

// Create course batch
export const createCourseBatch1 = async (req: Request, res: Response) => {
    try {
        let userData: any = req.user as IUser;
        const newCourseBatch = await CourseBatchRepository.createCourseBatch(req.body, userData);
        res.status(201).json(newCourseBatch);
    } catch (error) {
        if (error instanceof Error)
            res.status(500).json({ message: error.message });
        else
            res.status(500).json({ message: error });
    }
};

export const createCourseBatch = async (req: Request, res: Response) => {
    try {
        let userData: any = req.user as IUser;
        const imagePath = req.file?.path || "";

        const dataWithImage = {
            ...req.body,
            courseBatchImage: imagePath
        };

        const newCourseBatch = await CourseBatchRepository.createCourseBatch(dataWithImage, userData);

        res.status(201).json(newCourseBatch);
    } catch (error) {
        if (error instanceof Error)
            res.status(500).json({ message: error.message });
        else
            res.status(500).json({ message: error });
    }
};



// Get all course batches
export const findAllCourseBatches = async (req: Request, res: Response) => {
    try {
        const courseBatchs = await CourseBatchRepository.findAllCourseBatches();
        res.status(200).json(courseBatchs);
    } catch (error) {
        if (error instanceof Error)
            res.status(404).json({ message: error.message });
        else
            res.status(404).json({ message: error });
    }
};

// Find course batch by course batch ID
export const findCourseBatchById = async (req: Request, res: Response) => {
    try {
        const courseBatch = await CourseBatchRepository.findCourseBatchById(req.params.courseBatchId);
        res.status(200).json(courseBatch);
    } catch (error) {
        if (error instanceof Error)
            res.status(404).json({ message: error.message });
        else
            res.status(404).json({ message: error });
    }
};



// Update course batch by course batch ID
export const updateCourseBatchById = async (req: Request, res: Response) => {
    try {
        let userData: any = req.user as IUser;
        const updatedCourseBatch = await CourseBatchRepository.updateCourseBatchById(req.params.courseBatchId, req.body, userData);
        res.status(200).json(updatedCourseBatch);
    } catch (error) {
        if (error instanceof Error)
            res.status(400).json({ message: error.message });
        else
            res.status(400).json({ message: error });
    }
};

// Delete courseBatch by course batch ID
export const deleteCourseBatchById = async (req: Request, res: Response) => {
    try {
        let userData: any = req.user as IUser;
        const deletedCourseBatch = await CourseBatchRepository.deleteCourseBatchById(req.params.courseBatchId, userData);
        res.status(200).json(deletedCourseBatch);
    } catch (error) {
        if (error instanceof Error)
            res.status(404).json({ message: error.message });
        else
            res.status(404).json({ message: error });
    }
};


// Get all deleted course batches
export const findAllDeletedCourseBatches = async (req: Request, res: Response) => {
    try {
        const courseBatches = await CourseBatchRepository.findAllCourseBatches('Inactive');
        res.status(200).json(courseBatches);
    } catch (error) {
        if (error instanceof Error)
            res.status(404).json({ message: error.message });
        else
            res.status(404).json({ message: error });
    }
};

// restore course batch by course batch ID
export const restoreCourseBatchById = async (req: Request, res: Response) => {
    try {
        let userData: any = req.user as IUser;
        const restoredCourseBatch = await CourseBatchRepository.restoreCourseBatchById(req.params.courseBatchId, userData);
        res.status(200).json(restoredCourseBatch);
    } catch (error) {
        if (error instanceof Error)
            res.status(400).json({ message: error.message });
        else
            res.status(400).json({ message: error });
    }
};



// Function for Image Upload

export const uploadCourseBatchImage = async (req: Request, res: Response) => {
    try {
        const courseBatchId = req.params.courseBatchId;
        const imagePath = req.file?.path;

        if (!imagePath) {
            return res.status(400).json({ error: true, message: "Image not uploaded" });
        }

        const updated = await CourseBatchRepository.updateCourseBatchById(
            courseBatchId,
            { courseBatchImage: imagePath },
            req.user as IUser
        );

        return res.status(200).json({
            error: false,
            message: "Course batch image uploaded successfully",
            data: updated.data
        });
    } catch (error) {
        return res.status(500).json({
            error: true,
            message: error instanceof Error ? error.message : "Something went wrong"
        });
    }
};




const CourseBatchController = {
    createCourseBatch,
    findAllCourseBatches,
    findCourseBatchById,
    updateCourseBatchById,
    deleteCourseBatchById,
    findAllDeletedCourseBatches,
    restoreCourseBatchById,
    uploadCourseBatchImage
};

export default CourseBatchController;