import express from 'express';
import WebsiteController from '../controllers/website-controller';

const websiteRouter = express.Router();

websiteRouter.get('/find-all-course-batches-for-web', WebsiteController.findAllCourseBatchesForWeb);
websiteRouter.get('/find-all-courses-for-web', WebsiteController.findAllCoursesForWeb);
websiteRouter.get('/find-course-by-course-id-for-web/:courseId', WebsiteController.findCourseByIdForWeb);
websiteRouter.get('/find-all-course-batches-by-course-id-for-web/:courseId', WebsiteController.findAllCourseBatchesByCourseIdForWeb);
websiteRouter.get('/find-course-batch-by-id-for-web/:courseBatchId', WebsiteController.findCourseBatchByIdForWeb);

export default websiteRouter;
