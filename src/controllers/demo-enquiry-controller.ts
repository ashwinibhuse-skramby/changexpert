import { Request, Response } from 'express';
import DemoEnquiryRepository from '../repositories/mongo/demo-enquiry-repository';
import { IDemoEnquiry } from '../models/mongo/demo-enquiry-model';




// create demoEnquiry 

export const createDemoEnquiry = async (req: Request, res: Response) => {
  try {
    const demoEnquiryData = req.body as IDemoEnquiry;
    const userData = {
      userId: "webuser"
    };

    const result = await DemoEnquiryRepository.createDemoEnquiry(demoEnquiryData, userData);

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


// Get all demoEnquirys

export const findAllDemoEnquirys = async (req: Request, res: Response) => {
  try {
    const demoEnquirys = await DemoEnquiryRepository.findAllDemoEnquirys();
    res.status(200).json(demoEnquirys);
  } catch (error) {
    if (error instanceof Error)
      res.status(404).json({ error: true, message: error.message });
    else
      res.status(404).json({ error: true, message: error });
  }
};

// Find demoEnquiry by demoEnquiry ID

export const findDemoEnquiryById = async (req: Request, res: Response) => {
  try {
    const demoEnquiry = await DemoEnquiryRepository.findDemoEnquiryById(req.params.demoEnquiryId);
    res.status(200).json(demoEnquiry);
  } catch (error) {
    if (error instanceof Error)
      res.status(404).json({ error: true, message: error.message });
    else
      res.status(404).json({ error: true, message: error });
  }
};

const DemoEnquiryController = {
  findAllDemoEnquirys,
  findDemoEnquiryById,
  createDemoEnquiry
};

export default DemoEnquiryController;