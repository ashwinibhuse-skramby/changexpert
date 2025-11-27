import StudentCourse, { IStudentCourse } from '../../models/mongo/student-course-model';
import { IUser } from '../../types/user';
import CoursePaymentInstallmentRepository from './course-payment-installment-repository';
 
export const createStudentCourse = async (studentCourseData: IStudentCourse, userData: IUser) => {
  try {
    const studentCourse = new StudentCourse({
        student: studentCourseData.student,
        course: studentCourseData.course,
        courseFee: studentCourseData.courseFee,
        courseBatch: studentCourseData.courseBatch,
        paymentType: studentCourseData.paymentType,
        studentAdmissionDate: studentCourseData.studentAdmissionDate,
        createdBy: userData.userId,
        updatedBy: userData.userId
    });
 
    let newStudentCourse = await studentCourse.save();
 
    return {
      error: false,
      message: 'Student course created successfully',
      data: {
        studentCourse: newStudentCourse || {}
      }
    }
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
 
export const findAllStudentCourses = async (status?: string) => {
    try {
      status = status || "Active";
      const studentCourses = await StudentCourse.find({status});
 
      if (!studentCourses || studentCourses.length === 0) {
        throw new Error('No student courses found');
      }
 
      return {
        error: false,
        message: 'Student courses fetched successfully',
        data: {
          studentCourses: studentCourses || []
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
 
export const findStudentCourseById = async (studentCourseId: string) => {
    try {
        const studentCourse = await StudentCourse.findOne({_id: studentCourseId, status: "Active"})
        if (!studentCourse) {
          throw new Error('Student course not found');
        }
        return {
          error: false,
          message: 'Student course fetched successfully',
          data: {
            studentCourse: studentCourse || {}
          }
        };
    } catch(error) {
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
 
export const updateStudentCourseById = async (studentCourseId: string, studentCourseData: Partial<IStudentCourse>, userData: IUser) => {
  try {
    studentCourseData['updatedBy'] = userData.userId;
    const updatedStudentCourse = await StudentCourse.findOneAndUpdate({_id: studentCourseId, status: "Active"}, {$set: studentCourseData}, { new: true });
    if (!updatedStudentCourse) {
      throw new Error('Student course not updated');
    }
 
    return {
      error: false,
      message: 'Student course updated successfully',
      data: {
        studentCourse: updatedStudentCourse || {}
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
 
export const deleteStudentCourseById = async (studentCourseId: string, userData: IUser) => {
  try {
    let studentCourseData = {
      status: 'Inactive',
      updatedBy: userData.userId
    }
    const deletedStudentCourse = await StudentCourse.findOneAndUpdate({_id: studentCourseId, status: "Active"}, {$set: studentCourseData}, { new: true });
 
    if (!deletedStudentCourse) {
      throw new Error('Student course not deleted');
    }
 
    return {
      error: false,
      message: 'Student course deleted successfully',
      data: {
        studentCourseId: deletedStudentCourse._id || ""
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
 
export const deleteMultipleStudentCourseById = async (studentCourseIds: string[], userData: IUser) => {
  try {
    let studentCourseData = {
      status: 'Inactive',
      updatedBy: userData.userId
    }
    const deletedStudentCourses = await StudentCourse.updateMany( {_id: { $in: studentCourseIds }, status: "Active" }, {$set: studentCourseData});
    if (!deletedStudentCourses) {
      throw new Error('Student courses not deleted');
    }
    return {
      error: false,
      message: 'Student courses deleted successfully',
      data: {
        studentCourseIds: studentCourseIds || []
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
 
export const restoreStudentCourseById = async (studentCourseId: string, userData: IUser) => {
  try {
    let studentCourseData = {
      status: 'Active',
      updatedBy: userData.userId
    }
    const restoredStudentCourse = await StudentCourse.findOneAndUpdate({_id: studentCourseId, status: "Inactive"}, {$set: studentCourseData}, { new: true });
    if (!restoredStudentCourse) {
      throw new Error('Student course not restored');
    }
 
    return {
      error: false,
      message: 'Student course restored successfully',
      data: {
        studentCourse: restoredStudentCourse || {}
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

export const findAllStudentCoursesByStudentId = async (studentId: string) => {
  try {
    const studentCourses = await StudentCourse.find({ student: studentId })
                                              .populate('course', 'courseName courseDescription courseImage')
                                              .select("course");

    if (!studentCourses || studentCourses.length === 0) {
      throw new Error('No student courses found');
    }

    return {
      error: false,
      message: 'Student courses fetched successfully',
      data: {
        studentCourses: studentCourses || []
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

export const findStudentCourseByStudentCourseId = async (studentCourseId: string) => {
  try {
    const studentCourse = await StudentCourse.findOne({ _id: studentCourseId })
                                              .populate([{path: 'course', select: 'courseName courseDescription courseImage courseDuration placementDuration'}])
                                              .populate({
                                                path: 'courseBatch',
                                                populate: {
                                                  path: 'trainer',
                                                  select: 'firstName lastName'
                                                },
                                                select: 'trainer batchType batchStartDate batchStartTime batchStartTime batchEndTime'
                                              })
                                              .populate([{path: 'courseFee', select: 'feesType refundCourseFeesInPercentage'}])
                                              .select('student course courseBatch courseFee paymentType studentAdmissionDate');

    if (!studentCourse) {
      throw new Error('student course not found');
    }

    let studentCourseObj: any = studentCourse.toObject()
    let coursePaymentResponse = await CoursePaymentInstallmentRepository.findAllCoursePaymentInstallmentsByStudentCourseId(studentCourseId)
    studentCourseObj.coursePayment = coursePaymentResponse.data?.coursePayment

    return {
      error: false,
      message: 'Student course fetched successfully',
      data: {
        studentCourse: studentCourseObj || []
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
 
const StudentCourseRepository = {
  createStudentCourse,
  findAllStudentCourses,
  findStudentCourseById,
  updateStudentCourseById,
  deleteStudentCourseById,
  deleteMultipleStudentCourseById,
  restoreStudentCourseById,

  findAllStudentCoursesByStudentId,
  findStudentCourseByStudentCourseId,
};
 
export default StudentCourseRepository;