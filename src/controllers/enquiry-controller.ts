import { Request, Response } from 'express';
import EnquiryRepository from '../repositories/mongo/enquiry-repository';
import { IEnquiry } from '../models/mongo/enquiry-model';
import { IUser } from '../types/user';




// create enquiry 

export const createEnquiry = async (req: Request, res: Response) => {
  try {
    const enquiryData = req.body as IEnquiry;
    const userData = {
      userId: "webuser"
    };

    const result = await EnquiryRepository.createEnquiry(enquiryData, userData);

    if (result.error) {
      return res.status(400).json({ error: true, message: result.message });
    }

    return res.status(201).json(result);
  } catch (error) {
    if (error instanceof Error)
      return res.status(500).json({ error: true, message: error.message });
    else
      return res.status(500).json({ error: true, message: 'Internal Server Error' });
  }
};


// Get all enquirys

export const findAllEnquirys = async (req: Request, res: Response) => {
  try {
    const enquirys = await EnquiryRepository.findAllEnquirys();
    res.status(200).json(enquirys);
  } catch (error) {
    if (error instanceof Error)
      res.status(404).json({ error: true, message: error.message });
    else
      res.status(404).json({ error: true, message: error });
  }
};

// Find enquiry by enquiry ID

export const findEnquiryById = async (req: Request, res: Response) => {
  try {
    const enquiry = await EnquiryRepository.findEnquiryById(req.params.enquiryId);
    res.status(200).json(enquiry);
  } catch (error) {
    if (error instanceof Error)
      res.status(404).json({ error: true, message: error.message });
    else
      res.status(404).json({ error: true, message: error });
  }
};

const EnquiryController = {
  findAllEnquirys,
  findEnquiryById,
  createEnquiry
};

export default EnquiryController;