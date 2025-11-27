import CoursePaymentInstallment, { ICoursePaymentInstallment } from '../../models/mongo/course-payment-installment-model';
import { IUser } from '../../types/user';

export const createCoursePaymentInstallment = async (coursePaymentInstallmentData: Partial<ICoursePaymentInstallment>, userData: IUser) => {
  try {
    const coursePaymentInstallment = new CoursePaymentInstallment({
        studentCourse: coursePaymentInstallmentData.studentCourse,
        payment: coursePaymentInstallmentData.payment,
        transactionType: coursePaymentInstallmentData.transactionType,
        payableDate: coursePaymentInstallmentData.payableDate,
        payableAmount: coursePaymentInstallmentData.payableAmount,
        paymentStatus: coursePaymentInstallmentData.paymentStatus,
        paidDate: coursePaymentInstallmentData.paidDate,
        createdBy: userData.userId,
        updatedBy: userData.userId
    });
 
    let newCoursePaymentInstallment = await coursePaymentInstallment.save();
 
    return {
      error: false,
      message: 'Course payment installment created successfully',
      data: {
        coursePaymentInstallment: newCoursePaymentInstallment || {}
      }
    }
  } catch (error) {
    console.log(error)
    if(error instanceof Error) {
          return {
              error: true,
              message: error.message
          }
      } else {
          console.log("error", error)
          return {
              error: true,
              message: "Something went wrong"
          }
      }
  }
};
 


// export const findAllCoursePaymentInstallments = async (status?: string) => {
//     try {
//       status = status || "Active";
//       const coursePaymentInstallments = await CoursePaymentInstallment.find({status});
 
//       if (!coursePaymentInstallments || coursePaymentInstallments.length === 0) {
//         throw new Error('No Course Payment Installments found');
//       }
 
//       return {
//         error: false,
//         message: 'Course Payment Installments fetched successfully',
//         data: {
//           coursePaymentInstallments: coursePaymentInstallments || []
//         }
//       };
//     } catch (error) {
//         if(error instanceof Error) {
//           return {
//               error: true,
//               message: error.message
//           }
//       } else {
//           console.log("error", error)
//           return {
//               error: true,
//               message: "Something went wrong"
//           }
//       }
//     }
// };



// export const findCoursePaymentInstallmentById = async (coursePaymentInstallmentId: string) => {
//     try {
//         const coursePaymentInstallment = await CoursePaymentInstallment.findOne({_id: coursePaymentInstallmentId, status: "Active"})
//         if (!coursePaymentInstallment) {
//           throw new Error('Course Payment Installment not found');
//         }
//         return {
//           error: false,
//           message: 'Course Payment Installment fetched successfully',
//           data: {
//             coursePaymentInstallment: coursePaymentInstallment || {}
//           }
//         };
//     } catch(error) {
//         if(error instanceof Error) {
//           return {
//               error: true,
//               message: error.message
//           }
//       } else {
//           console.log("error", error)
//           return {
//               error: true,
//               message: "Something went wrong"
//           }
//       }
//     }
// };


export const findAllCoursePaymentInstallments = async (status?: string) => {
  try {
    status = status || "Active";

    const coursePaymentInstallments = await CoursePaymentInstallment.aggregate([
      { $match: { status } },

      {
        $lookup: {
          from: "payments",
          localField: "payment",
          foreignField: "_id",
          as: "paymentDetails"
        }
      },
      { $unwind: { path: "$paymentDetails", preserveNullAndEmptyArrays: true } },

      {
        $lookup: {
          from: "studentcourses",
          localField: "studentCourse",
          foreignField: "_id",
          as: "studentCourseDetails"
        }
      },
      { $unwind: { path: "$studentCourseDetails", preserveNullAndEmptyArrays: true } },

      {
        $project: {
          _id: "$studentCourseDetails.student",             //  student Id
          studentCourse: "$studentCourse",                  //  Student Course Id
          courseBatchId: "$studentCourseDetails.courseBatch",
          courseFeesId: "$studentCourseDetails.courseFee",
          coursePaymentId: "$payment",
          payableDate: "$payableDate",
          payableAmount: "$payableAmount",
          paymentStatus: "$paymentStatus",
          paidDate: "$paidDate",
          status: "$status",
          createdBy: "$createdBy",
          createdAt: "$createdAt",
          updatedAt: "$updatedAt"
        }
      }
    ]);

    if (!coursePaymentInstallments.length) {
      throw new Error("No Course Payment Installments found");
    }

    return {
      error: false,
      message: "Course Payment Installments fetched successfully",
      data: {
        coursePaymentInstallments,
      },
    };
  } catch (error) {
    if (error instanceof Error) {
      return { error: true, message: error.message };
    } else {
      console.log("error", error);
      return { error: true, message: "Something went wrong" };
    }
  }
};



export const findCoursePaymentInstallmentById = async (coursePaymentInstallmentId: string) => {
  try {
    const result = await CoursePaymentInstallment.aggregate([
      {
        $match: {
          _id: coursePaymentInstallmentId,
          status: "Active"
        }
      },

      {
        $lookup: {
          from: "payments",
          localField: "payment",
          foreignField: "_id",
          as: "paymentDetails"
        }
      },
      { $unwind: { path: "$paymentDetails", preserveNullAndEmptyArrays: true } },

      {
        $lookup: {
          from: "studentcourses",
          localField: "studentCourse",
          foreignField: "_id",
          as: "studentCourseDetails"
        }
      },
      { $unwind: { path: "$studentCourseDetails", preserveNullAndEmptyArrays: true } },

      {
        $project: {
          _id: "$studentCourseDetails.student",
          studentCourse: "$studentCourse",
          courseBatchId: "$studentCourseDetails.courseBatch",
          courseFeesId: "$studentCourseDetails.courseFee",
          coursePaymentId: "$payment",
          payableDate: "$payableDate",
          payableAmount: "$payableAmount",
          paymentStatus: "$paymentStatus",
          paidDate: "$paidDate",
          status: "$status",
          createdBy: "$createdBy",
          createdAt: "$createdAt",
          updatedAt: "$updatedAt"
        }
      }
    ]);

    if (!result || result.length === 0) {
      throw new Error("Course Payment Installment not found");
    }

    return {
      error: false,
      message: "Course Payment Installment fetched successfully",
      data: {
        coursePaymentInstallment: result[0],
      },
    };
  } catch (error) {
    if (error instanceof Error) {
      return { error: true, message: error.message };
    } else {
      console.log("error", error);
      return { error: true, message: "Something went wrong" };
    }
  }
};





export const updateCoursePaymentInstallmentById = async (coursePaymentInstallmentId: string, coursePaymentInstallmentData: Partial<ICoursePaymentInstallment>, userData: IUser) => {
  try {
    coursePaymentInstallmentData['updatedBy'] = userData.userId;
    const updatedCoursePaymentInstallment = await CoursePaymentInstallment.findOneAndUpdate({_id: coursePaymentInstallmentId, status: "Active"}, {$set: coursePaymentInstallmentData}, { new: true });
    if (!updatedCoursePaymentInstallment) {
      throw new Error('Course payment installment not updated');
    }
 
    return {
      error: false,
      message: 'Course payment installment updated successfully',
      data: {
        coursePaymentInstallment: updatedCoursePaymentInstallment || {}
      }
    };
  } catch (error) {
        console.log(error)
        if(error instanceof Error) {
          return {
              error: true,
              message: error.message
          }
      } else {
          console.log("error", error)
          return {
              error: true,
              message: "Something went wrong"
          }
      }
  }
};
 
export const deleteCoursePaymentInstallmentById = async (coursePaymentInstallmentId: string, userData: IUser) => {
  try {
    let coursePaymentInstallmentData = {
      status: 'Inactive',
      updatedBy: userData.userId
    }
    const deletedCoursePaymentInstallment = await CoursePaymentInstallment.findOneAndUpdate({_id: coursePaymentInstallmentId, status: "Active"}, {$set: coursePaymentInstallmentData}, { new: true });
 
    if (!deletedCoursePaymentInstallment) {
      throw new Error('Course Payment Installment not deleted');
    }
 
    return {
      error: false,
      message: 'Course Payment Installment deleted successfully',
      data: {
        coursePaymentInstallmentId: deletedCoursePaymentInstallment._id || ""
      }
    };
  } catch (error) {
    if(error instanceof Error) {
          return {
              error: true,
              message: error.message
          }
      } else {
          console.log("error", error)
          return {
              error: true,
              message: "Something went wrong"
          }
      }
  }
};
 
export const deleteMultipleCoursePaymentInstallmentById = async (coursePaymentInstallmentIds: string[], userData: IUser) => {
  try {
    let coursePaymentInstallmentData = {
      status: 'Inactive',
      updatedBy: userData.userId
    }
    const deletedCoursePaymentInstallments = await CoursePaymentInstallment.updateMany( {_id: { $in: coursePaymentInstallmentIds }, status: "Active" }, {$set: coursePaymentInstallmentData});
    if (!deletedCoursePaymentInstallments) {
      throw new Error('Course Payment Installments not deleted');
    }
    return {
      error: false,
      message: 'Course Payment Installments deleted successfully',
      data: {
        coursePaymentInstallmentIds: coursePaymentInstallmentIds || []
      }
    };
  } catch (error) {
    if(error instanceof Error) {
          return {
              error: true,
              message: error.message
          }
      } else {
          console.log("error", error)
          return {
              error: true,
              message: "Something went wrong"
          }
      }
  }
};
 
export const restoreCoursePaymentInstallmentById = async (coursePaymentInstallmentId: string, userData: IUser) => {
  try {
    let coursePaymentInstallmentData = {
      status: 'Active',
      updatedBy: userData.userId
    }
    const restoredCoursePaymentInstallment = await CoursePaymentInstallment.findOneAndUpdate({_id: coursePaymentInstallmentId, status: "Inactive"}, {$set: coursePaymentInstallmentData}, { new: true });
    if (!restoredCoursePaymentInstallment) {
      throw new Error('Course Payment Installment not restored');
    }
 
    return {
      error: false,
      message: 'Course Payment Installment restored successfully',
      data: {
        coursePaymentInstallment: restoredCoursePaymentInstallment || {}
      }
    };
  } catch (error) {
      if(error instanceof Error) {
          return {
              error: true,
              message: error.message
          }
      } else {
          console.log("error", error)
          return {
              error: true,
              message: "Something went wrong"
          }
      }
  }
};

export const findAllCoursePaymentInstallmentsByStudentCourseId = async (studentCourseId: string, status?: string) => {
  try {
    status = status || "Active";
    const coursePaymentInstallments = await CoursePaymentInstallment.find({studentCourse: studentCourseId, status})
                                                                    .select('-__v -status -createdAt -updatedAt -createdBy -updatedBy');

    if (!coursePaymentInstallments || coursePaymentInstallments.length === 0) {
      throw new Error('Course payment installments not found');
    }

    let coursePayment: any = {
      payableAmount: 0,
      paidAmount: 0,
      remainingAmount: 0,
      installments: coursePaymentInstallments || []
    }

    for (let coursePaymentInstallment of coursePaymentInstallments) {
      if(coursePaymentInstallment.paymentStatus == 'Unpaid') {
        coursePayment.remainingAmount = coursePayment.remainingAmount + coursePaymentInstallment.payableAmount
      } else if(coursePaymentInstallment.paymentStatus == 'Paid') {
        coursePayment.paidAmount = coursePayment.paidAmount + coursePaymentInstallment.payableAmount
      }
      coursePayment.payableAmount = coursePayment.payableAmount + coursePaymentInstallment.payableAmount
    }

    return {
      error: false,
      message: 'Course payment fetched successfully',
      data: {
        coursePayment: coursePayment || {}
      }
    };
  } catch (error) {
      if(error instanceof Error) {
        return {
            error: true,
            message: error.message
        }
    } else {
        console.log("error", error)
        return {
            error: true,
            message: "Something went wrong"
        }
    }
  }
};
 
const CoursePaymentInstallmentRepository = {
  createCoursePaymentInstallment,
  findAllCoursePaymentInstallments,
  findCoursePaymentInstallmentById,
  updateCoursePaymentInstallmentById,
  deleteCoursePaymentInstallmentById,
  deleteMultipleCoursePaymentInstallmentById,
  restoreCoursePaymentInstallmentById,

  findAllCoursePaymentInstallmentsByStudentCourseId,
};
 
export default CoursePaymentInstallmentRepository;