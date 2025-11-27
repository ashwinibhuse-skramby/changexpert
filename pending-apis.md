- Upcoming all avaibale batches: /* No Auth */ - Done -> [API: Website:findAllCourseBatchesForWeb]
    - course name
    - course image // not added
    - batchType
    - batchDescription // not added
    - batchStartDate
    - batchEndDate
    - batchStartTime
    - batchEndTime
    - trainer name

- fecth all available courses: // Home Page /* No Auth */ - Done -> [API: Website:find-all-courses-for-web]
    - course name
    - course image // not added
    - course description

- course detail by courseId: // Home Page -> View Details /* No Auth */ - Done -> [API: Website:find-course-by-course-id-for-web]
    - course name
    - course description
    - course duration
    - placement duration
    - syllabus pdf url
    - fees with placement: OneTime/Installments
    - fees without placement: OneTime/Installments

- course batches by couseId: // Home Page -> Select Payment /* No Auth */ - Done -> [API: Website:find-all-course-batches-by-course-id-for-web]
    - course name
    - course image // not added
    - batchType
    - batchDescription // not added
    - batchStartDate
    - batchEndDate
    - batchStartTime
    - batchEndTime
    - trainer name

- fecth batch details by batchId: // Home -> Select Payment -> Select Batch /* No Auth */ - Done -> [API: Website:find-course-batch-by-id-for-web]
    - course name
    - course image // not added
    - batchType
    - batchDescription // not added
    - batchStartDate
    - batchEndDate
    - batchStartTime
    - batchEndTime
    - trainer name

- fetch student profile by studentId: /* Auth: role:student */ - Done -> [API: Student Dashboard:find-student-profile]
    - first name
    - last name
    - dateOfBirth
    - gender
    - qualification
    - mobile
    - personalEmailId
    - officialEmailId
    - studentProfilePhoto

- update student profile by studentId: /* Auth: role:student */ - Done -> [API: Student Dashboard:update-student-profile]
    - first name
    - last name
    - mobile
    - studentProfilePhoto
    - dateOfBirth
    - gender
    - qualification

- fecth my courses: /* Auth: role:student */ - Done -> [API: Student Dashboard:find-all-student-courses]
    - course name
    - course image // not added
    - course description

- fecth my course detail by studentCourseId: /* Auth: role:student */ // Home -> Select Payment -> Select Batch -> Enroll Now - Done -> [API: Student Dashboard: find-student-course-by-id]
    - course name
    - trainer name
    - course duration
    - date of purchase
    - payment type
    - payableAmount
    - paidAmount
    - remainingAmount
    - installments
        - installmentDate
        - installmentAmount
        - paymentStatus
        - paidDate

- create razorpay order:                        /* Auth: role:student */ - Done -> [API: Razorpay: create-order]
- course purchase payment - Full Pay:           /* Auth: role:student */ - Done -> [API: Student Course:createStudentCourse - Full Pay]
- course purchase payment - Installment Pay:    /* Auth: role:student */ - Done -> [API: Student Course:createStudentCourse - Installment Pay]
- pay pending EMI:                              /* Auth: role:student */ - Done -> [API: Course Payment Installment:payCoursePaymentInstallment - EMI Pay]

- login - Done -> [API: Student:signin]
- register - Done -> [API: Student:signup]

- change password - Pending
- forgot password - Pending

