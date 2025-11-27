import CourseFeeInstallmentStructure, { ICourseFeeInstallmentStructure } from '../../models/mongo/course-fee-installment-structure-model';
import { IUser } from '../../types/user';
 
export const createCourseFeeInstallmentStructure = async (courseFeeInstallmentStructureData: ICourseFeeInstallmentStructure, userData: IUser) => {
  try {
    const courseFeeInstallmentStructure = new CourseFeeInstallmentStructure({
        course: courseFeeInstallmentStructureData.course,
        courseFee: courseFeeInstallmentStructureData.courseFee,
        courseFeesInstallments: courseFeeInstallmentStructureData.courseFeesInstallments,
        createdBy: userData.userId,
        updatedBy: userData.userId
    });
 
    let newCourseFeeInstallmentStructure = await courseFeeInstallmentStructure.save();
 
    return {
      error: false,
      message: 'Course fees installments structure created successfully',
      data: {
        courseFeeInstallmentStructure: newCourseFeeInstallmentStructure || {}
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
 
export const findAllCourseFeeInstallmentStructures = async (status?: string) => {
    try {
      status = status || "Active";
      const courseFeeInstallmentStructures = await CourseFeeInstallmentStructure.find({ status });
 
      if (!courseFeeInstallmentStructures || courseFeeInstallmentStructures.length === 0) {
        throw new Error('No course fees installments structure found');
      }

      return {
        error: false,
        message: 'Course fees installments structure fetched successfully',
        data: {
          courseFeeInstallmentStructures: courseFeeInstallmentStructures || []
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

export const findCourseFeeInstallmentStructureById = async (courseFeeInstallmentStructureId: string) => {
  try {
      const courseFeeInstallmentStructure = await CourseFeeInstallmentStructure.findOne({ _id: courseFeeInstallmentStructureId, status: "Active"})
      if (!courseFeeInstallmentStructure) {
        throw new Error('Course fees installments structure not found');
      }
      return {
        error: false,
        message: 'Course fees installments structure fetched successfully',
        data: {
          courseFeeInstallmentStructure: courseFeeInstallmentStructure || {}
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
 
export const updateCourseFeeInstallmentStructureById = async (courseFeeInstallmentStructureId: string, courseFeeInstallmentStructureData: Partial<ICourseFeeInstallmentStructure>, userData: IUser) => {
  try {
    courseFeeInstallmentStructureData['updatedBy'] = userData.userId;
    const updatedCourseFeeInstallmentStructure = await CourseFeeInstallmentStructure.findOneAndUpdate({_id: courseFeeInstallmentStructureId, status: "Active"}, {$set: courseFeeInstallmentStructureData}, { new: true });
    if (!updatedCourseFeeInstallmentStructure) {
      throw new Error('Course fee installments structure not updated');
    }
 
    return {
      error: false,
      message: 'Course fee installments structure updated successfully',
      data: {
        courseFeeInstallmentStructure: updatedCourseFeeInstallmentStructure || {}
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
 
export const deleteCourseFeeInstallmentStructureById = async (courseFeeInstallmentStructureId: string, userData: IUser) => {
  try {
    let courseFeeInstallmentStructureData = {
      status: 'Inactive',
      updatedBy: userData.userId
    }
    const deletedCourseFeeInstallmentStructure = await CourseFeeInstallmentStructure.findOneAndUpdate({_id: courseFeeInstallmentStructureId, status: "Active"}, {$set: courseFeeInstallmentStructureData}, { new: true });
 
    if (!deletedCourseFeeInstallmentStructure) {
      throw new Error('Course fee installments structure not deleted');
    }
 
    return {
      error: false,
      message: 'Course fee installments structure deleted successfully',
      data: {
        courseFeeInstallmentStructureId: deletedCourseFeeInstallmentStructure._id || ""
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
 
export const deleteMultipleCourseFeeInstallmentStructureById = async (courseFeeInstallmentStructureIds: string[], userData: IUser) => {
  try {
    let courseFeeInstallmentStructureData = {
      status: 'Inactive',
      updatedBy: userData.userId
    }
    const deletedCourseFeeInstallmentStructures = await CourseFeeInstallmentStructure.updateMany( {_id: { $in: courseFeeInstallmentStructureIds }, status: "Active" }, {$set: courseFeeInstallmentStructureData});
    if (!deletedCourseFeeInstallmentStructures) {
      throw new Error('Course fees installments structure not deleted');
    }
    return {
      error: false,
      message: 'Course fees installments structure deleted successfully',
      data: {
        courseFeeInstallmentStructureIds: courseFeeInstallmentStructureIds || []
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
 
export const restoreCourseFeeInstallmentStructureById = async (courseFeeInstallmentStructureId: string, userData: IUser) => {
  try {
    let courseFeeInstallmentStructureData = {
      status: 'Active',
      updatedBy: userData.userId
    }
    const restoredCourseFeeInstallmentStructure = await CourseFeeInstallmentStructure.findOneAndUpdate({_id: courseFeeInstallmentStructureId, status: "Inactive"}, {$set: courseFeeInstallmentStructureData}, { new: true });
    if (!restoredCourseFeeInstallmentStructure) {
      throw new Error('Course fee installments structure not restored');
    }
 
    return {
      error: false,
      message: 'Course fee installments structure restored successfully',
      data: {
        courseFeeInstallmentStructure: restoredCourseFeeInstallmentStructure || {}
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

export const findAllCourseFeeInstallmentStructuresByIds = async (courseFeeIds: string[], status?: string) => {
  try {
    status = status || "Active";
    const courseFeeInstallmentStructures = await CourseFeeInstallmentStructure.find({ courseFee: courseFeeIds, status }, "course courseFee courseFeesInstallments");

    if (!courseFeeInstallmentStructures || courseFeeInstallmentStructures.length === 0) {
      throw new Error('No course fees installments structure found');
    }

    return {
      error: false,
      message: 'Course fees installment structures fetched successfully',
      data: {
        courseFeeInstallmentStructures: courseFeeInstallmentStructures || []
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
 
const CourseFeeInstallmentStructureRepository = {
  createCourseFeeInstallmentStructure,
  findAllCourseFeeInstallmentStructures,
  findCourseFeeInstallmentStructureById,
  updateCourseFeeInstallmentStructureById,
  deleteCourseFeeInstallmentStructureById,
  deleteMultipleCourseFeeInstallmentStructureById,
  restoreCourseFeeInstallmentStructureById,

  findAllCourseFeeInstallmentStructuresByIds,
};
 
export default CourseFeeInstallmentStructureRepository;