const express = require('express');

const app = express();

app.use(express.json());

const port = 3001;

const students = [
    {
        id: 1,
        name: "Theodora Utuh",
        age: 28,
        course: "Clinical Therapy"
    },
    {
        id: 2,
        name: "Akinsola Tunji",
        age: 36,
        course: "Computer Science"
    }
];

app.get("/students", (req, res) => {
    res.json(students);
});

app.get("/students/:id", (req, res) => {
    const studentId = parseInt(req.params.id);
    const student = students.find((student) => student.id === studentId);
    res.json(student);
});

app.post("/students", (req, res) => {
    const newStudent = {
        id: students.length + 1,
        name: req.body.name,
        age: req.body.age,
        course: req.body.course
    };
    students.push(newStudent);
    res.status(201).json(newStudent);
});

app.put("/students/:id", (req, res) => {
    const studentId = parseInt(req.params.id);
    const student = students.find((student) => student.id === studentId);

    student.name = req.body.name,
    student.age = req.body.age,
    student.course = req.body.course;

    res.json(students);
});

app.delete("/students/:id", (req, res) => {
    const studentId = parseInt(req.params.id);

    const studentIndex = students.findIndex((student) => student.id === studentId);

    students.splice(studentIndex, 1);

    res.json({
        message: "Student deleted successfully"
    });
});








app.get("/", (req, res) => {
    res.send("Welcome to the Student Management API");
});





app.listen(port, () => {
    console.log(`server is running on port ${port}`);
});


