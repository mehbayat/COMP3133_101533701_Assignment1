# COMP3133 - Assignment 1: Employee Management System

## Student Information
- **Student ID**: 101533701
- **Course**: COMP3133 - Full Stack Development II

## Description
A backend Employee Management System built with Node.js, Express, GraphQL (Apollo Server), and MongoDB. Features user authentication with encrypted passwords and full CRUD operations for employee management with Cloudinary image upload support.

## Tech Stack
- **Runtime**: Node.js
- **Framework**: Express.js
- **API**: GraphQL with Apollo Server
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: bcryptjs for password encryption
- **Image Storage**: Cloudinary
- **Validation**: Mongoose validators + GraphQL error handling

## Setup & Installation

1. Clone the repository:
```bash
git clone https://github.com/mehbayat/COMP3133_101533701_Assignment1.git
cd COMP3133_101533701_Assignment1
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file:
```
PORT=4000
MONGODB_URI=mongodb://localhost:27017/comp3133_101533701_Assignment1
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

4. Start the server:
```bash
npm start
```

5. Open GraphQL Playground at `http://localhost:4000/graphql`

## GraphQL API Operations

### Mutations
| Operation | Description |
|-----------|-------------|
| `signup` | Create a new user account |
| `addEmployee` | Add a new employee with Cloudinary photo upload |
| `updateEmployeeById` | Update employee details by ID |
| `deleteEmployeeById` | Delete an employee by ID |

### Queries
| Operation | Description |
|-----------|-------------|
| `login` | Login with username/email and password |
| `getAllEmployees` | Get list of all employees |
| `searchEmployeeById` | Search employee by ID |
| `searchEmployeeByDesignationOrDepartment` | Search employees by designation or department |

## Sample User for Testing
```
Username: admin
Email: admin@example.com
Password: admin123
```

## Sample GraphQL Queries

### Signup
```graphql
mutation {
  signup(username: "admin", email: "admin@example.com", password: "admin123") {
    id
    username
    email
  }
}
```

### Login
```graphql
query {
  login(usernameOrEmail: "admin", password: "admin123") {
    message
    user {
      id
      username
      email
    }
  }
}
```

### Add Employee
```graphql
mutation {
  addEmployee(
    first_name: "John"
    last_name: "Doe"
    email: "john.doe@example.com"
    gender: "Male"
    designation: "Software Engineer"
    salary: 75000
    date_of_joining: "2024-01-15"
    department: "Engineering"
  ) {
    id
    first_name
    last_name
    email
    designation
    department
    salary
  }
}
```

### Get All Employees
```graphql
query {
  getAllEmployees {
    id
    first_name
    last_name
    email
    gender
    designation
    salary
    date_of_joining
    department
  }
}
```

### Search Employee by ID
```graphql
query {
  searchEmployeeById(eid: "EMPLOYEE_ID_HERE") {
    id
    first_name
    last_name
    email
    designation
    department
  }
}
```

### Search by Designation or Department
```graphql
query {
  searchEmployeeByDesignationOrDepartment(department: "Engineering") {
    id
    first_name
    last_name
    designation
    department
  }
}
```

### Update Employee
```graphql
mutation {
  updateEmployeeById(eid: "EMPLOYEE_ID_HERE", salary: 85000) {
    id
    first_name
    last_name
    salary
  }
}
```

### Delete Employee
```graphql
mutation {
  deleteEmployeeById(eid: "EMPLOYEE_ID_HERE") {
    id
    first_name
    last_name
  }
}
```
