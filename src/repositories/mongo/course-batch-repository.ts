import CourseBatch, { ICourseBatch } from '../../models/mongo/course-batch-model';
import { IUser } from '../../types/user';

export const createCourseBatch = async (courseBatchData: ICourseBatch, userData: IUser) => {
  try {
    const courseBatch = new CourseBatch({
      course: courseBatchData.course,
      trainer: courseBatchData.trainer,
      batchType: courseBatchData.batchType,
      batchAdmissionStartDate: courseBatchData.batchAdmissionStartDate,
      batchAdmissionEndDate: courseBatchData.batchAdmissionEndDate,
      batchStartDate: courseBatchData.batchStartDate,
      batchEndDate: courseBatchData.batchEndDate,
      batchStartTime: courseBatchData.batchStartTime,
      batchEndTime: courseBatchData.batchEndTime,
      batchDescription: courseBatchData.batchDescription,
      createdBy: userData.userId,
      updatedBy: userData.userId,
    });

    let newCourseBatch = await courseBatch.save();

    return {
      error: false,
      message: 'Course batch created successfully',
      data: {
        courseBatch: newCourseBatch || {}
      }
    }
  } catch (error) {
    if (error instanceof Error) {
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

export const findAllCourseBatches = async (status?: string) => {
  try {
    status = status || "Active";
    const courseBatches = await CourseBatch.find({ status });

    if (!courseBatches || courseBatches.length === 0) {
      return {
        error: true,
        message: "No course batches found"
      }
    }

    return {
      error: false,
      message: 'Course batches fetched successfully',
      data: {
        courseBatches: courseBatches || []
      }
    };
  } catch (error) {
    if (error instanceof Error) {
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

export const findCourseBatchById = async (courseBatchId: string) => {
  try {
    const courseBatch = await CourseBatch.findOne({ _id: courseBatchId, status: "Active" })
    if (!courseBatch) {
      return {
        error: true,
        message: "Course batch not found"
      }
    }
    return {
      error: false,
      message: 'Course batch fetched successfully',
      data: {
        courseBatch: courseBatch || {}
      }
    };
  } catch (error) {
    if (error instanceof Error) {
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

export const updateCourseBatchById = async (courseBatchId: string, courseBatchData: Partial<ICourseBatch>, userData: IUser) => {
  try {
    courseBatchData['updatedBy'] = userData.userId;
    const updatedCourseBatch = await CourseBatch.findOneAndUpdate({ _id: courseBatchId, status: "Active" }, { $set: courseBatchData }, { new: true });
    if (!updatedCourseBatch) {
      return {
        error: true,
        message: "Course batch not updated"
      }
    }

    return {
      error: false,
      message: 'Course batch updated successfully',
      data: {
        courseBatch: updatedCourseBatch || {}
      }
    };
  } catch (error) {
    if (error instanceof Error) {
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

export const deleteCourseBatchById = async (courseBatchId: string, userData: IUser) => {
  try {
    let courseBatchData = {
      status: 'Inactive',
      updatedBy: userData.userId
    }
    const deletedCourseBatch = await CourseBatch.findOneAndUpdate({ _id: courseBatchId, status: "Active" }, { $set: courseBatchData }, { new: true });

    if (!deletedCourseBatch) {
      return {
        error: true,
        message: "Course batch not deleted"
      }
    }

    return {
      error: false,
      message: 'Course batch deleted successfully',
      data: {
        courseBatchId: deletedCourseBatch._id || ""
      }
    };
  } catch (error) {
    if (error instanceof Error) {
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

export const restoreCourseBatchById = async (courseBatchId: string, userData: IUser) => {
  try {
    let courseBatchData = {
      status: 'Active',
      updatedBy: userData.userId
    }
    const restoredCourseBatch = await CourseBatch.findOneAndUpdate({ _id: courseBatchId, status: "Inactive" }, { $set: courseBatchData }, { new: true });
    if (!restoredCourseBatch) {
      return {
        error: true,
        message: "Course batch not restored"
      }
    }
    return {
      error: false,
      message: 'Course batch restored successfully',
      data: {
        courseBatch: restoredCourseBatch || {}
      }
    };
  } catch (error) {
    if (error instanceof Error) {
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



export const findAllCourseBatchesForWeb = async (status?: string) => {
  try {
    status = status || "Active";
    const courseBatches = await CourseBatch.find({ status })
      .select('-__v -createdAt -updatedAt -createdBy -updatedBy')
      .populate([
        {
          path: 'course',
          select: 'courseName' // include only courseName from Course
        },
        {
          path: 'trainer',
          select: 'firstName lastName' // include only firstName and lastName from Employee
        }
      ]);

    if (!courseBatches || courseBatches.length === 0) {
      return {
        error: true,
        message: "No course batches found"
      }
    } 
    return {
      error: false,
      message: 'Course batches fetched successfully',
      data: {
        courseBatches: courseBatches || []
      }
    };
  } catch (error) {
    if (error instanceof Error) {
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

export const findAllCourseBatchesByCourseIdForWeb = async (courseId: string, status?: string) => {
  try {
    status = status || "Active";
    const courseBatches = await CourseBatch.find({ course: courseId, status })
      .select('-__v -createdAt -updatedAt -createdBy -updatedBy')
      .populate([
        {
          path: 'course',
          select: 'courseName' // include only courseName from Course
        },
        {
          path: 'trainer',
          select: 'firstName lastName' // include only firstName and lastName from Employee
        }
      ]);

    if (!courseBatches || courseBatches.length === 0) {
      return {
        error: true,
        message: "No course batches found"
      }
    }

    return {
      error: false,
      message: 'Course batches fetched successfully',
      data: {
        courseBatches: courseBatches || []
      }
    };
  } catch (error) {
    if (error instanceof Error) {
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

export const findCourseBatchByIdForWeb = async (courseBatchId: string, status?: string) => {
  try {
    status = status || "Active";
    const courseBatch = await CourseBatch.findOne({ _id: courseBatchId, status })
      .select('-__v -createdAt -updatedAt -createdBy -updatedBy')
      .populate([
        {
          path: 'course',
          select: 'courseName' // include only courseName from Course
        },
        {
          path: 'trainer',
          select: 'firstName lastName' // include only firstName and lastName from Employee
        }
      ]);

    if (!courseBatch) {
      return {
        error: true,
        message: "No course batch found"
      }
    }

    return {
      error: false,
      message: 'Course batch fetched successfully',
      data: {
        courseBatch: courseBatch || {}
      }
    };
  } catch (error) {
    if (error instanceof Error) {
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


export const uploadCourseBatchImage = async (courseBatchId: string, imagePath: string) => {
  const updatedBatch = await CourseBatch.findByIdAndUpdate(
    courseBatchId,
    { courseBatchImage: imagePath, updatedAt: new Date() },
    { new: true }
  );
  if (!updatedBatch) {
    return {
      error: true,
      message: 'Course batch not found',
    };
  }
  return {
    error: false,
    message: 'Image uploaded successfully',
    data: {
      courseBatch: updatedBatch,
    },
  };
};



const CourseBatchRepository = {
  createCourseBatch,
  findAllCourseBatches,
  findCourseBatchById,
  updateCourseBatchById,
  deleteCourseBatchById,
  restoreCourseBatchById,
  findAllCourseBatchesForWeb,
  findAllCourseBatchesByCourseIdForWeb,
  findCourseBatchByIdForWeb,
  uploadCourseBatchImage
};

export default CourseBatchRepository;