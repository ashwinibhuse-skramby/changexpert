import express from 'express';
import CourseBatchController, { uploadCourseBatchImage } from '../controllers/course-batch-controller';
import { authenticateToken } from '../middlewares/auth-middleware';
import courseBatchImageUpload from '../middlewares/course-batch-image-upload';

const courseBatchRouter = express.Router();

courseBatchRouter.post('/',authenticateToken,courseBatchImageUpload.single('courseBatchImage'), CourseBatchController.createCourseBatch);
courseBatchRouter.get('/', authenticateToken, CourseBatchController.findAllCourseBatches);
courseBatchRouter.get('/:courseBatchId', authenticateToken, CourseBatchController.findCourseBatchById);
courseBatchRouter.put('/:courseBatchId', authenticateToken, CourseBatchController.updateCourseBatchById);
courseBatchRouter.post('/upload-image/:courseBatchId',authenticateToken,courseBatchImageUpload.single('courseBatchImage'), uploadCourseBatchImage );
courseBatchRouter.delete('/:courseBatchId', authenticateToken, CourseBatchController.deleteCourseBatchById);
courseBatchRouter.get('/find/all-deleted-course-batches', authenticateToken, CourseBatchController.findAllDeletedCourseBatches);
courseBatchRouter.put('/restore/:courseBatchId', authenticateToken, CourseBatchController.restoreCourseBatchById);

export default courseBatchRouter;
