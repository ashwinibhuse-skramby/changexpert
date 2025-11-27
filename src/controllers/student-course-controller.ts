import { Request, Response } from 'express';
import StudentCourseRepository from '../repositories/mongo/student-course-repository';
import { IUser } from '../types/user';
import RazorpayService from '../services/razorpay-service';
import PaymentRepository from '../repositories/mongo/payment-repository';
import CourseFeeInstallmentStructureRepository from '../repositories/mongo/course-fee-installment-structure-repository';
import DateUtils from '../utils/date-lib';
import CoursePaymentInstallmentRepository from '../repositories/mongo/course-payment-installment-repository';
 
// Create studentCourses
export const createStudentCourse = async (req: Request, res: Response) => {
    try {
        let userData: any = req.user as IUser;

        const razorpayResponse = {
            razorpay_order_id: req.body.razorpay_order_id,
            razorpay_payment_id: req.body.razorpay_payment_id,
            razorpay_signature: req.body.razorpay_signature
        }
    
        const verifyPaymentResponse = await RazorpayService.verifyPayment(razorpayResponse)
    
        if (!verifyPaymentResponse.error) {
            // Signature matched – payment is verified
            const studentCourseData: any = {
                student: userData.userId,
                course: req.body.course,
                courseBatch: req.body.courseBatch,
                courseFee: req.body.courseFee,
                paymentType: req.body.paymentType,
                studentAdmissionDate: new Date()
            }
            const newStudentCourse = await StudentCourseRepository.createStudentCourse(studentCourseData, userData);

            const paymentData: any = {
                student: userData.userId,
                amount: req.body.amount,
                paymentType: "Purchased",
                razorpayOrderId: req.body.razorpay_order_id,
                razorpayPaymentId: req.body.razorpay_payment_id,
                razorpaySecretId: req.body.razorpay_signature,
                remarks: req.body.remarks,
            }
            const paymentResponse: any = await PaymentRepository.createPayment(paymentData, userData);

            if(req.body.paymentType == 'Full Pay' && newStudentCourse.data) {
                let coursePaymentInstallmentData: any = {
                    studentCourse: newStudentCourse.data.studentCourse._id,
                    payment: paymentResponse.data.payment._id,
                    transactionType: 'Purchased',
                    payableDate: new Date(),
                    payableAmount: req.body.amount,
                    paymentStatus: 'Paid',
                    paidDate: new Date()
                }
                await CoursePaymentInstallmentRepository.createCoursePaymentInstallment(coursePaymentInstallmentData, userData)
            } else if(req.body.paymentType == 'Installment Pay' && newStudentCourse.data) {
                let courseFeeInstallmentStructureId = req.body.courseFeeInstallmentStructure
                let courseFeeInstallmentStructure: any = await CourseFeeInstallmentStructureRepository.findCourseFeeInstallmentStructureById(courseFeeInstallmentStructureId)
                if(!courseFeeInstallmentStructure.error) {
                    let courseFeesInstallments = courseFeeInstallmentStructure.data.courseFeeInstallmentStructure.courseFeesInstallments
                    let coursePaymentInstallmentData: any = {
                        studentCourse: newStudentCourse.data.studentCourse._id,
                        payment: paymentResponse.data.payment._id,
                        transactionType: 'Purchased',
                        payableDate: new Date(),
                        payableAmount: courseFeesInstallments.length > 0 ? courseFeesInstallments[0] : 0,
                        paymentStatus: 'Paid',
                        paidDate: new Date()
                    }
                    await CoursePaymentInstallmentRepository.createCoursePaymentInstallment(coursePaymentInstallmentData, userData)

                    let days = 0
                    for (let i = 1; i < courseFeesInstallments.length; i++) {
                        days = days + 30
                        coursePaymentInstallmentData = {
                            studentCourse: newStudentCourse.data?.studentCourse._id,
                            payment: null,
                            transactionType: 'Purchased',
                            payableDate: DateUtils.incrementDateTime(new Date(), days, "days"),
                            payableAmount: courseFeesInstallments[i],
                            paymentStatus: 'Unpaid',
                            paidDate: null
                        }
                        await CoursePaymentInstallmentRepository.createCoursePaymentInstallment(coursePaymentInstallmentData, userData)
                    }
                }
            }
    
            res.status(201).json({
                error: false,
                message: 'Payment completed successfully',
                data: {
                    studentCourse: newStudentCourse.data?.studentCourse,
                    payment: paymentResponse.data?.payment
                }
            });
        } else {
            // Signature mismatch
            res.status(400).json({
                error: true,
                message: 'Payment failed'
            });
        }
    } catch (error) {
      if(error instanceof Error)
        res.status(500).json({ message: error.message });
      else
        res.status(500).json({ message: error });
    }
};

// Create studentCourses
export const createFreeStudentCourse = async (req: Request, res: Response) => {
    try {
        let userData: any = req.user as IUser;
    
            // Signature matched – payment is verified
            const studentCourseData: any = {
                student: userData.userId,
                course: req.body.course,
                courseBatch: req.body.courseBatch,
                courseFee: req.body.courseFee,
                paymentType: req.body.paymentType,
                studentAdmissionDate: new Date()
            }
            const newStudentCourse = await StudentCourseRepository.createStudentCourse(studentCourseData, userData);
    
            res.status(201).json({
                error: false,
                message: 'Student registered successfully for course',
                data: {
                    studentCourse: newStudentCourse.data?.studentCourse
                }
            });
        } catch (error) {
      if(error instanceof Error)
        res.status(500).json({ message: error.message });
      else
        res.status(500).json({ message: error });
    }
};
 
// Get all studentCourses
export const findAllStudentCourses = async (req: Request, res: Response) => {
    try {
      const studentCourses = await StudentCourseRepository.findAllStudentCourses();
      res.status(200).json(studentCourses);
    } catch (error) {
        if(error instanceof Error)
            res.status(404).json({ message: error.message });
        else
            res.status(404).json({ message: error });
    }
};
 
// Find studentCourse by studentCourse ID
export const findStudentCourseById = async (req: Request, res: Response) => {
    try {
        const studentCourse = await StudentCourseRepository.findStudentCourseById(req.params.studentCourseId);
        res.status(200).json(studentCourse);
    } catch (error) {
        if(error instanceof Error)
            res.status(404).json({ message: error.message });
        else
            res.status(404).json({ message: error });
    }
};

const StudentCourseController = {
    createStudentCourse,
    createFreeStudentCourse,
    findAllStudentCourses,
    findStudentCourseById
};
  
export default StudentCourseController;