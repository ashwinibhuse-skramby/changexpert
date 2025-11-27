Users:
    - student
    - trainer
    - admin

- Student:
    - studentId: string;
    - role: 'student';
    - firstName: string;
    - lastName: string;
    - dateOfBirth: string;
    - qualification: string;
    - gender: 'Male' | 'Female';
    - officialEmailId?: string;
    - email?: string;
    - emailPassword?: string;
    - status: enum('Active', 'Inactive')
    - createdBy: string
    - updatedBy: string
    - createdAt: date
    - updatedAt: date

- Employee
    - employeeId: string;
    - role: 'trainer' | 'admin';
    - firstName: string;
    - lastName: string;
    - dateOfBirth: string;
    - qualification: string;
    - gender: 'Male' | 'Female';
    - email?: string;
    - emailPassword?: string;
    - status: enum('Active', 'Inactive')
    - createdBy: string
    - updatedBy: string
    - createdAt: date
    - updatedAt: date

- Course: // Yogesh - 1
    - courseId
    - courseName: string
    - courseDescription: string
    - courseSyllabus: string
    - courseDuration: string
    - placementDuration: string
    - status: enum('Active', 'Inactive')
    - createdBy: string
    - updatedBy: string
    - createdAt: date
    - updatedAt: date

- CourseFee: // Ganesh - 1
    - courseFeesId
    - courseId
    - feesType: enum('WithPlacement', 'WithoutPlacement')
    - courseFees: number
    - refundCourseFeesInPercentage: number
    - status: enum('Active', 'Inactive')
    - createdBy: string
    - updatedBy: string
    - createdAt: date
    - updatedAt: date

- CourseFeeInstallmentStructure:
    - courseFeeInstallmentStructureId
    - courseId
    - courseFeesInstallments: [number]
    - status: enum('Active', 'Inactive')
    - createdBy: string
    - updatedBy: string
    - createdAt: date
    - updatedAt: date

- CourseBatch: // Akshay Kale - 1
    - courseBatchId
    - courseId
    - trainerId // i.e. employeeId
    - batchType: enum('Weekdays', 'Weekend')
    - batchAdmissionStartDate
    - batchAdmissionEndDate
    - batchStartDate: Date
    - batchEndDate: Date
    - batchStartTime: string
    - batchEndTime: string
    - status: enum('Active', 'Inactive')
    - createdBy: string
    - updatedBy: string
    - createdAt: date
    - updatedAt: date

Payment:
    - _id: string // paymentId
    - student: string // Ref: Student
    - amount: number
    - paymentType ['Purchased', 'Partial Refunded', 'Full Refunded']
    - razorpayOrderId: string
    - razorpayPaymentId: string
    - razorpaySecretId: string
    - remarks
    - status: string
    - createdBy: string
    - updatedBy: string
    - createdAt: date
    - updatedAt: date

CoursePaymentInstallment: // Akshay & Akshay
    - coursePaymentInstallmentId
    - studentId: string
    - courseId: string
    - courseBatchId: string
    - courseFeesId: string
    - coursePaymentId: string;
    - emiDate: Date
    - emiAmount: number
    - paymentStatus: ['Unpaid', 'Paid']
    - paidDate: Date
    - status: string
    - createdBy: string
    - updatedBy: string
    - createdAt: date
    - updatedAt: date

StudentCourse: // Akshay Jadhav - 1
    - studentCourseId
    - studentId: string
    - courseId
    - courseFeeId
    - courseBatchId: string
    - coursePaymentId: string
    - studentAdmissionDate
    - status: string
    - createdBy: string
    - updatedBy: string
    - createdAt: date
    - updatedAt: date








- verify-payment:
    - razorpayOrderId: "string"
    - razorpayPaymentId: "string"
    - razorpaySecretId: "string"
- create-student-course:
    - student: userData.userId
    - course: "CO0000000001"
    - courseBatch: "CB0000000001"
    - courseFee: "CF0000000001"
    - paymentType: [ 'Full Pay', 'Installment Pay' ]
    - studentAdmissionDate: "2025-06-20"
- create-payment:
    - student: userData.userId
    - amount: 120000
    - paymentType: 'Purchased'
    - razorpayOrderId: "string"
    - razorpayPaymentId: "string"
    - razorpaySecretId: "string"
    - remarks: "string"
- create-course-payment-installment:
    - studentCourse: "SC0000000001"
    - payment: payment._id
    - transactionType: 'Purchased'
    - payableDate: "2025-06-20"
    - payableAmount: 120000
    - paymentStatus: 'Paid'
    - paidDate: "2025-06-20"


- verify-payment:
    - razorpayOrderId: "string"
    - razorpayPaymentId: "string"
    - razorpaySecretId: "string"
- create-payment:
    - student: userData.userId
    - amount: 40000
    - paymentType: 'Purchased'
    - razorpayOrderId: "string"
    - razorpayPaymentId: "string"
    - razorpaySecretId: "string"
    - remarks: "string"
- update-course-payment-installment-by:-> coursePaymentInstallmentId:
    - payment: payment._id
    - paymentStatus: 'Paid'
    - paidDate: "2025-06-20"

