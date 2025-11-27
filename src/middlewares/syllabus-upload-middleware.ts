import multer from 'multer';
import path from 'path';

const syllabusStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/syllabus');
  },
  filename: (req, file, cb) => {
    const uniqueName = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, uniqueName + path.extname(file.originalname));
  }
});

const pdfFileFilter = (req: any, file: any, cb: any) => {
  if (file.mimetype === 'application/pdf') cb(null, true);
  else cb(new Error('Only PDF files are allowed!'), false);
};

const uploadSyllabus = multer({
  storage: syllabusStorage,
  fileFilter: pdfFileFilter
});

export default uploadSyllabus;
