import express from 'express';
import EnquiryController from '../controllers/enquiry-controller';

const enquiryRouter = express.Router();

enquiryRouter.post('/', EnquiryController.createEnquiry);
enquiryRouter.get('/', EnquiryController.findAllEnquirys);
enquiryRouter.get('/:enquiryId', EnquiryController.findEnquiryById);

export default enquiryRouter;
