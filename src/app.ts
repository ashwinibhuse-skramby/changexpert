import express, { Application, Request, Response } from 'express';
import session from 'express-session';
import mongoose from 'mongoose';
import cors from 'cors';
import helmet from 'helmet';
import bodyParser from 'body-parser';
import dotenv from 'dotenv';

import { errorHandler, notFoundHandler } from './middlewares/error-middleware';

import razorpayRouter from './routes/razorpay-route';
import studentRouter from './routes/student-route';
import employeeRouter from './routes/employee-route';
import courseRouter from './routes/course-route';
import courseFeeRouter from './routes/course-fee-route';
import courseFeeInstallmentStructureRouter from './routes/course-fee-installment-structure-route';
import courseBatchRouter from './routes/course-batch-route';
import paymentRouter from './routes/payment-route';
import coursePaymentInstallmentRouter from './routes/course-payment-installment-route';
import studentCourseRouter from './routes/student-course-route';
import websiteRouter from './routes/website-route';
import studentDashboardRouter from './routes/student-dashboard-route';
import demoEnquiry from './routes/demo-enquiry-route'
import path from 'path';
import enquiryRouter from './routes/enquiry-route';

dotenv.config();

const app: Application = express();

const serviceBaseUrl: string = "/api";

// Middleware setup
app.use(cors());
app.use(helmet());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Session middleware
app.use(session({
    secret: 'your-session-secret',
    resave: false,
    saveUninitialized: false
}));

app.use(`${serviceBaseUrl}/uploads`, express.static(path.join(__dirname, '../uploads')));

// Routes
app.use(`${serviceBaseUrl}/razorpay`, razorpayRouter);
app.use(`${serviceBaseUrl}/student`, studentRouter);
app.use(`${serviceBaseUrl}/employee`, employeeRouter);
app.use(`${serviceBaseUrl}/course`, courseRouter);
app.use(`${serviceBaseUrl}/course-fee`, courseFeeRouter);
app.use(`${serviceBaseUrl}/course-fee-installment-structure`, courseFeeInstallmentStructureRouter);
app.use(`${serviceBaseUrl}/course-batch`, courseBatchRouter);
app.use(`${serviceBaseUrl}/payment`, paymentRouter);
app.use(`${serviceBaseUrl}/course-payment-installment`, coursePaymentInstallmentRouter);
app.use(`${serviceBaseUrl}/student-course`, studentCourseRouter);
app.use(`${serviceBaseUrl}/enquiry`, enquiryRouter);
app.use(`${serviceBaseUrl}/demo-enquiry`, demoEnquiry);



app.use(`${serviceBaseUrl}/website`, websiteRouter);
app.use(`${serviceBaseUrl}/student-dashboard`, studentDashboardRouter);

app.get('/', (req: Request, res: Response) => {
    res.status(200).json({ message: 'Welcome e-learning' });
});


// Error Handling
app.use(notFoundHandler);
app.use(errorHandler);

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/elearningdb', {})
        .then(() => console.log('MongoDB connected'))
        .catch((error) => console.log(`MongoDB connection error: ${error}`));

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
