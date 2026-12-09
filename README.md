# Employee Management API

## Project Description
The Employee Management API is a simple REST API developed using Node.js and Express.js. It is used to register, update, search, and delete employee details.

Employee records are stored in a JavaScript array.

## Technologies Used
- Node.js
- Express.js
- JavaScript
- Postman
- GitHub

## Project Features
1. Employee Registration
2. Employee Profile Update
3. Employee Search
4. Employee Deletion
5. Request Validation
6. Error Handling

## Installation and Setup

1. Clone the repository:

```bash
git clone https://github.com/YOUR-USERNAME/EmployeeManagementAPI.git
```

2. Open the project folder:

```bash
cd EmployeeManagementAPI
```

3. Install dependencies:

```bash
npm install
```

4. Start the server:

```bash
node server.js
```

Server URL:

http://localhost:3000

## API Endpoints

| Operation | Method | Endpoint |
|---|---|---|
| Register Employee | POST | /api/v1/employees |
| Update Employee | PUT | /api/v1/employees/:id |
| Search Employee | GET | /api/v1/employees?name=Meena |
| Delete Employee | DELETE | /api/v1/employees/:id |

## Sample Employee JSON

```json
{
  "id": 203,
  "name": "Meena Raj",
  "email": "meena@example.com",
  "department": "HR",
  "salary": 42000
}
```

## HTTP Status Codes

- 200 – Successful request
- 201 – Employee registered successfully
- 400 – Invalid request
- 404 – Employee not found
- 409 – Duplicate employee ID
- 500 – Internal server error

## Testing

All API endpoints can be tested using Postman.

## Storage
Employee details are stored in a JavaScript array. Data will be lost when the server restarts.

## Author
Your Name

## GitHub Repository
https://github.com/YOUR-USERNAME/EmployeeManagementAPI
