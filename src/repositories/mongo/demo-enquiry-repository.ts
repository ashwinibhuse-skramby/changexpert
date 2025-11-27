import DemoEnquiry, { IDemoEnquiry } from '../../models/mongo/demo-enquiry-model';
import { IUser } from '../../types/user';

export const createDemoEnquiry = async (demoEnquiryData: IDemoEnquiry, userData: IUser) => {
  try {
    const demoEnquiry = new DemoEnquiry({

      fullName: demoEnquiryData.fullName,
      email: demoEnquiryData.email,
      mobileNumber: demoEnquiryData.mobileNumber,
      interestedCourse: demoEnquiryData.interestedCourse,
      createdBy: userData.userId,
      updatedBy: userData.userId
    });

    let newDemoEnquiry = await demoEnquiry.save();

    return {
      error: false,
      message: 'Demo Enquiry created successfully',
      data: {
        demoEnquiry: newDemoEnquiry || {}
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

export const findAllDemoEnquirys = async (status?: string) => {
  try {
    status = status || 'Active'
    const demoEnquirys = await DemoEnquiry.find({ status });
    if (!demoEnquirys.length) {
      return {
        error: true,
        message: 'No demo Enquiry found'
      };
    }

    return {
      error: false,
      message: 'Demo Enquiry fetched successfully',
      data: {
        demoEnquirys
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

export const findDemoEnquiryById = async (demoEnquiryId: string) => {
  try {
    const demoEnquiry = await DemoEnquiry.findOne({ _id: demoEnquiryId, status: 'Active' });
    if (!demoEnquiry) {
      return {
        error: true,
        message: 'Demo Enquiry not found'
      };
    }

    return {
      error: false,
      message: 'Demo Enquiry fetched successfully',
      data: {
        demoEnquiry
      }
    };
  } catch (error: any) {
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

const DemoEnquiryRepository = {
  createDemoEnquiry,
  findAllDemoEnquirys,
  findDemoEnquiryById
};

export default DemoEnquiryRepository;