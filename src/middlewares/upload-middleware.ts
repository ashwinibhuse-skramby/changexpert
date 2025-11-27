import multer from 'multer';
import path from 'path';

const storage = multer.diskStorage({
  destination: (req: any, _file: any, cb: (arg0: null, arg1: string) => void) => {
    cb(null, 'uploads/courses'); // Local folder where files will be stored
  },
  filename: (req: any, file: { originalname: string; }, cb: (arg0: null, arg1: string) => void) => {
    const uniqueName = Date.now() + '-' + Math.round(Math.random() * 1e9);
    const ext = path.extname(file.originalname);
    cb(null, uniqueName + ext);
  }
});

const upload = multer({ storage });

export default upload;
