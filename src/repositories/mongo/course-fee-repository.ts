import CourseFee, { ICourseFee } from '../../models/mongo/course-fee-model';
import { IUser } from '../../types/user';
import CourseFeeInstallmentStructureRepository from './course-fee-installment-structure-repository';
 
export const createCourseFee = async (courseFeeData: ICourseFee, userData: IUser) => {
  try {
    const courseFee = new CourseFee({
        course: courseFeeData.course,
        feesType: courseFeeData.feesType,
        courseFees: courseFeeData.courseFees,
        refundCourseFeesInPercentage: courseFeeData.refundCourseFeesInPercentage,
        createdBy: userData.userId,
        updatedBy: userData.userId
    });
 
    let newCourseFee = await courseFee.save();
 
    return {
      error: false,
      message: 'Course fees created successfully',
      data: {
        courseFee: newCourseFee || {}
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
 
export const findAllCourseFees = async (status?: string) => {
    try {
      status = status || "Active";
      const courseFees = await CourseFee.find({status});
 
      if (!courseFees || courseFees.length === 0) {
        throw new Error('No course fees found');
      }
 
      return {
        error: false,
        message: 'Course fees fetched successfully',
        data: {
          courseFees: courseFees || []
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
  
export const findCourseFeeById = async (courseFeeId: string) => {
  try {
      const courseFees = await CourseFee.findOne({ _id: courseFeeId, status: "Active"})
      if (!courseFees) {
        throw new Error('Course fees not found');
      }
      return {
        error: false,
        message: 'Course fees fetched successfully',
        data: {
          courseFees: courseFees || []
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
 
export const updateCourseFeeById = async (courseFeeId: string, courseFeeData: Partial<ICourseFee>, userData: IUser) => {
  try {
    courseFeeData['updatedBy'] = userData.userId;
    const updatedCourseFee = await CourseFee.findOneAndUpdate({_id: courseFeeId, status: "Active"}, {$set: courseFeeData}, { new: true });
    if (!updatedCourseFee) {
      throw new Error('Course fee not updated');
    }
 
    return {
      error: false,
      message: 'Course fee updated successfully',
      data: {
        courseFee: updatedCourseFee || {}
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
 
export const deleteCourseFeeById = async (courseFeeId: string, userData: IUser) => {
  try {
    let courseFeeData = {
      status: 'Inactive',
      updatedBy: userData.userId
    }
    const deletedCourseFee = await CourseFee.findOneAndUpdate({_id: courseFeeId, status: "Active"}, {$set: courseFeeData}, { new: true });
 
    if (!deletedCourseFee) {
      throw new Error('Course fee not deleted');
    }
 
    return {
      error: false,
      message: 'Course fee deleted successfully',
      data: {
        courseFeeId: deletedCourseFee._id || ""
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
 
export const deleteMultipleCourseFeeById = async (courseFeeIds: string[], userData: IUser) => {
  try {
    let courseFeeData = {
      status: 'Inactive',
      updatedBy: userData.userId
    }
    const deletedCourseFees = await CourseFee.updateMany( {_id: { $in: courseFeeIds }, status: "Active" }, {$set: courseFeeData});
    if (!deletedCourseFees) {
      throw new Error('Course fees not deleted');
    }
    return {
      error: false,
      message: 'Course fees deleted successfully',
      data: {
        courseFeeIds: courseFeeIds || []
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
 
export const restoreCourseFeeById = async (courseFeeId: string, userData: IUser) => {
  try {
    let courseFeeData = {
      status: 'Active',
      updatedBy: userData.userId
    }
    const restoredCourseFee = await CourseFee.findOneAndUpdate({_id: courseFeeId, status: "Inactive"}, {$set: courseFeeData}, { new: true });
    if (!restoredCourseFee) {
      throw new Error('Course fee not restored');
    }
 
    return {
      error: false,
      message: 'Course fee restored successfully',
      data: {
        courseFee: restoredCourseFee || {}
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

export const findAllCourseFeesByCourseId = async (courseId: string) => {
  try {
    const courseFees = await CourseFee.find({ course: courseId, status: 'Active' }, "feesType courseFees refundCourseFeesInPercentage");

    if (!courseFees || courseFees.length === 0) {
      throw new Error('No course fees found');
    }

    const courseFeeIds: any = courseFees.map((item: any) => item._id)

    const courseFeeInstallmentStructureResponse = await CourseFeeInstallmentStructureRepository.findAllCourseFeeInstallmentStructuresByIds(courseFeeIds)

    let newCourseFees = courseFees.map((item: any) => {
      let item3 = item.toObject()
      let feeInstallments =  courseFeeInstallmentStructureResponse.data?.courseFeeInstallmentStructures.filter((item2: any) => item2.courseFee == item3._id)
      item3.feeInstallments = feeInstallments
      return item3
    })

    return {
      error: false,
      message: 'Course fees fetched successfully',
      data: {
        courseFees: newCourseFees || []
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

const CourseFeeRepository = {
  createCourseFee,
  findAllCourseFees,
  findCourseFeeById,
  updateCourseFeeById,
  deleteCourseFeeById,
  deleteMultipleCourseFeeById,
  restoreCourseFeeById,

  findAllCourseFeesByCourseId,
};
 
export default CourseFeeRepository;