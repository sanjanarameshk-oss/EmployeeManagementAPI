
const express = require("express");

const app = express();
app.use(express.json());

const PORT = 3000;

let employees = [];

// Home Page
app.get("/", (req, res) => {
    res.send("Employee Management API is Running Successfully!");
});

// Validate Employee
function validateEmployee(data) {
    if (
        !data.id ||
        !Number.isInteger(Number(data.id)) ||
        Number(data.id) <= 0 ||
        !data.name ||
        !data.name.trim() ||
        !data.email ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email) ||
        !data.department ||
        !data.department.trim() ||
        data.salary === undefined ||
        data.salary === "" ||
        !Number.isFinite(Number(data.salary)) ||
        Number(data.salary) <= 0
    ) {
        return false;
    }
    return true;
}

// 1. Employee Registration
app.post("/api/v1/employees", (req, res) => {
    const employee = req.body;

    if (!validateEmployee(employee)) {
        return res.status(400).json({
            message: "Invalid request. Check employee details."
        });
    }

    const id = Number(employee.id);

    if (employees.find(emp => emp.id === id)) {
        return res.status(409).json({
            message: "Employee ID already exists"
        });
    }

    employee.id = id;
    employee.salary = Number(employee.salary);
    employees.push(employee);

    res.status(201).json({
        message: "Employee registered successfully",
        employee
    });
});

// 2. Employee Profile Update
app.put("/api/v1/employees/:id", (req, res) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            message: "Invalid employee ID"
        });
    }

    const index = employees.findIndex(emp => emp.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: "Employee not found"
        });
    }

    const updatedEmployee = {
        ...req.body,
        id
    };

    if (!validateEmployee(updatedEmployee)) {
        return res.status(400).json({
            message: "Invalid employee details"
        });
    }

    updatedEmployee.salary = Number(updatedEmployee.salary);
    employees[index] = updatedEmployee;

    res.status(200).json({
        message: "Profile updated successfully",
        employee: updatedEmployee
    });
});

// 3. Employee Search
app.get("/api/v1/employees", (req, res) => {
    const name = req.query.name;

    if (!name || !name.trim()) {
        return res.status(400).json({
            message: "Please provide employee name"
        });
    }

    const result = employees.filter(emp =>
        emp.name.toLowerCase().includes(name.toLowerCase())
    );

    if (result.length === 0) {
        return res.status(404).json({
            message: "No employees found"
        });
    }

    res.status(200).json(result);
});

// 4. Employee Deletion
app.delete("/api/v1/employees/:id", (req, res) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            message: "Invalid employee ID"
        });
    }

    const index = employees.findIndex(emp => emp.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: "Employee not found"
        });
    }

    employees.splice(index, 1);

    res.status(200).json({
        message: "Employee deleted successfully"
    });
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
