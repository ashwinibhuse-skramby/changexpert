import express from 'express';
import DemoEnquiryController from '../controllers/demo-enquiry-controller';

const demoEnquiry = express.Router();

demoEnquiry.post('/', DemoEnquiryController.createDemoEnquiry);
demoEnquiry.get('/', DemoEnquiryController.findAllDemoEnquirys);
demoEnquiry.get('/:demoEnquiryId', DemoEnquiryController.findDemoEnquiryById);

export default demoEnquiry;
