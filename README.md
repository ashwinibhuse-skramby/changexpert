- install mongodb:
    - open terminal
        - /bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
        - brew tap mongodb/brew
        - brew install mongodb-community@7.0
        - brew services start mongodb/brew/mongodb-community@7.0
        - mongosh

- mongodb export:
    - mongodump --db elearningdb --out ~/Downloads/mongobackup
- mongodb import:
    - mongorestore --db elearningdb ~/Downloads/mongobackup/elearningdb

- clone elearning nodejs project:
    - git clone https://github.com/Skramby-Technology-Solutions/e-learning-backend.git
    - cd e-learning-backend
    - git checkout develop
    - npm install
    - npm run dev
    - use url in api test:
        - http://127.0.0.1:5000/api/



pending task:

add course:
    - upload course image: courseImage
add trainer:
    - update trainer image: trainerProfilePhoto
update student profile:
    - update student profile photo: studentProfilePhoto
add batch:
    - batchDescription: text required


find course:
    - courseImage
find trainer:
    - trainerProfilePhoto
find studnet profile:
    - studentProfilePhoto
find batch:
    - batchDescription



Login to admin panel: admin / superadmin

Admin Dashboard:
    - Student
        - List
        - List By Id
    - Employee
        - Add
        - Update // Optional
        - Delete // Optional
        - List
        - List By Id
    - Course
        - Add
        - Update
        - List
        - List By Id
    - CourseBatch
        - Add
        - Update
        - List
        - List By Id
    - CourseFee
        - Add
        - Update
        - List
        - List By Id
    - CourseFeeInstallmentStructure
        - Add
        - Update
        - List
        - List By Id
    - StudentCourse
        - List
        - List By Id
    - Payment
        - List
        - List By Id
    - CoursePaymentInstallment
        - List
        - List By Id
    - Profile
        - View Profile
        - Logout






ChangeXpert:
    - Backend:
        - Nodejs: 5000
        - MongoDB: 27017
    - Frontend:
        - React: 3000

https://changexpert.com/api/



EC2#1:
    - IP:
        - Private IP: 12.0.1.54
        - Public IP: 145.65.87.98
    - InternetAccessAllowed
        - Internet Gateway
    - Security Groups:
        - ssh:22
        - http:80
    - Install ngInx:
        - url redirection config:
            - https://changexpert.com/api/ - http://12.0.1.55:5000
            - https://changexpert.com/{apart-from-api}/ - http://12.0.1.55:3000

EC2#2:
    - IP:
        - Private IP: 12.0.1.55
    - InternetAccessAllowed
        - NAT Gateway
    - install docker
    - install docker-compose

    - Install git client
    - git clone <repo_url>
    - cd project-directory
    - docker-compose up -d --build

    - docker-compose:
        - install nodejs
        - install mongodb

        - react-project
            - npm i
            - npm run dev
        - nodejs project
            - npm i
            - npm run dev

    ps1: node:5000 - internet required
    ps2: mongodb:27017 - no internet required
    ps3: react:3000 - internet required




Step#1: create super admin

db.employees.insertOne({
  "_id": "EM0000000001",
  "role": "superadmin",
  "firstName": "Super",
  "lastName": "Admin",
  "dateOfBirth": "03-06-1991",
  "qualification": "Not Applicable",
  "gender": "Male",
  "email": "superadmin@changexpert.com",
  "emailPassword": "$2b$10$U6zaSpPLCGG5Rv2RWvxO8eCoSgdtpFCJwfMsSSrUpAcQ28SuHBIKW" // "123456"
})

db.employees.find();
