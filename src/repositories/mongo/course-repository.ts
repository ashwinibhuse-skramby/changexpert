import Course, { ICourse } from '../../models/mongo/course-model';
import { IUser } from '../../types/user';
import CourseFeeInstallmentStructureRepository from './course-fee-installment-structure-repository';
import CourseFeeRepository from './course-fee-repository';

export const createCourse = async (courseData: ICourse, userData: IUser) => {
  try {
    const course = new Course({
      courseName: courseData.courseName,
      courseDescription: courseData.courseDescription,
      courseSyllabus: courseData.courseSyllabus,
      courseDuration: courseData.courseDuration,
      placementDuration: courseData.placementDuration,
      courseImage: courseData.courseImage,
      courseMode: courseData.courseMode,
      grossFees: courseData.grossFees,
      netFees: courseData.netFees,
      discount: courseData.discount,
      courseType: courseData.courseType,
      createdBy: userData.userId,
      updatedBy: userData.userId,
    });

    let newCourse = await course.save();

    return {
      error: false,
      message: 'Course created successfully',
      data: {
        course: newCourse || {}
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

export const findAllCourses = async (status?: string) => {
  try {
    status = status || "Active";
    const courses = await Course.find({ status });

    if (!courses || courses.length === 0) {
      throw new Error('No courses found');
    }

    return {
      error: false,
      message: 'Courses fetched successfully',
      data: {
        courses: courses || []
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

export const findCourseById = async (courseId: string) => {
  try {
    const course = await Course.findOne({ _id: courseId, status: "Active" })
    if (!course) {
      throw new Error('Course not found');
    }
    return {
      error: false,
      message: 'Course fetched successfully',
      data: {
        course: course || {}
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

export const updateCourseById = async (courseId: string, courseData: Partial<ICourse>, userData: IUser) => {
  try {
    courseData['updatedBy'] = userData.userId;
    const updatedCourse = await Course.findOneAndUpdate({ _id: courseId, status: "Active" }, { $set: courseData }, { new: true });
    if (!updatedCourse) {
      throw new Error('Course not updated');
    }

    return {
      error: false,
      message: 'Course updated successfully',
      data: {
        course: updatedCourse || {}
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

export const deleteCourseById = async (courseId: string, userData: IUser) => {
  try {
    let courseData = {
      status: 'Inactive',
      updatedBy: userData.userId
    }
    const deletedCourse = await Course.findOneAndUpdate({ _id: courseId, status: "Active" }, { $set: courseData }, { new: true });

    if (!deletedCourse) {
      throw new Error('Course not deleted');
    }

    return {
      error: false,
      message: 'Course deleted successfully',
      data: {
        courseId: deletedCourse._id || ""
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

export const deleteMultipleCourseById = async (courseIds: string[], userData: IUser) => {
  try {
    let courseData = {
      status: 'Inactive',
      updatedBy: userData.userId
    }
    const deletedCourses = await Course.updateMany({ _id: { $in: courseIds }, status: "Active" }, { $set: courseData });
    if (!deletedCourses) {
      throw new Error('Courses not deleted');
    }
    return {
      error: false,
      message: 'Courses deleted successfully',
      data: {
        courseIds: courseIds || []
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

export const restoreCourseById = async (courseId: string, userData: IUser) => {
  try {
    let courseData = {
      status: 'Active',
      updatedBy: userData.userId
    }
    const restoredCourse = await Course.findOneAndUpdate({ _id: courseId, status: "Inactive" }, { $set: courseData }, { new: true });
    if (!restoredCourse) {
      throw new Error('Course not restored');
    }

    return {
      error: false,
      message: 'Course restored successfully',
      data: {
        course: restoredCourse || {}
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

export const findAllCoursesForWeb = async (status?: string) => {
  try {
    status = status || "Active";
    const courses = await Course.find({ status }, "courseName courseDescription courseImage courseMode grossFees netFees discount courseType");

    if (!courses || courses.length === 0) {
      throw new Error('No courses found');
    }

    return {
      error: false,
      message: 'Courses fetched successfully',
      data: {
        courses: courses || []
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

export const findCourseByIdForWeb = async (courseId: string) => {
  try {
    const course = await Course.findOne({ _id: courseId, status: "Active" }, "courseName courseDescription courseImage courseSyllabus courseDuration placementDuration")
    if (!course) {
      throw new Error('Course not found');
    }

    const courseFeeResponse = await CourseFeeRepository.findAllCourseFeesByCourseId(course._id)

    return {
      error: false,
      message: 'Course fetched successfully',
      data: {
        course: course || {},
        courseFees: courseFeeResponse.data?.courseFees || [],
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

const CourseRepository = {
  createCourse,
  findAllCourses,
  findCourseById,
  updateCourseById,
  deleteCourseById,
  deleteMultipleCourseById,
  restoreCourseById,

  findAllCoursesForWeb,
  findCourseByIdForWeb,
};

export default CourseRepository;