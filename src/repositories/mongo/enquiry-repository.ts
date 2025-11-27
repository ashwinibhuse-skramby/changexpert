import Enquiry, { IEnquiry } from '../../models/mongo/enquiry-model';
import { IUser } from '../../types/user';

export const createEnquiry = async (enquiryData: IEnquiry, userData: IUser) => {
  try {
    const enquiry = new Enquiry({

      fullName: enquiryData.fullName,
      email: enquiryData.email,
      mobileNumber: enquiryData.mobileNumber,
      heardFrom: enquiryData.heardFrom,
      enquiryNote: enquiryData.enquiryNote || '',
      createdBy: userData.userId,
      updatedBy: userData.userId
    });

    let newEnquiry = await enquiry.save();

    return {
      error: false,
      message: 'Enquiry created successfully',
      data: {
        enquiry: newEnquiry || {}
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

export const findAllEnquirys = async (status?: string) => {
  try {
    status = status || 'Active'
    const enquirys = await Enquiry.find({ status });
    if (!enquirys.length) {
      return {
        error: true,
        message: 'No enquirys found'
      };
    }

    return {
      error: false,
      message: 'Enquirys fetched successfully',
      data: {
        enquirys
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

export const findEnquiryById = async (enquiryId: string) => {
  try {
    const enquiry = await Enquiry.findOne({ _id: enquiryId, status: 'Active' });
    if (!enquiry) {
      return {
        error: true,
        message: 'Enquiry not found'
      };
    }

    return {
      error: false,
      message: 'Enquiry fetched successfully',
      data: {
        enquiry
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

const EnquiryRepository = {
  createEnquiry,
  findAllEnquirys,
  findEnquiryById
};

export default EnquiryRepository;