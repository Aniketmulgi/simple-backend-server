
const Student = require('../models/Student');

// GET all students
async function handleGetAllStudents(req, res) {
    try {
        const students = await Student.find();
        return res.status(200).json(students);
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
}



// GET single student 
async function handleGetStudentById(req, res) {
    try {
        const student = await Student.findById(req.params.id);

        if (!student) {
            return res.status(404).json({ message: "Student not found" });
        }

        return res.status(200).json(student);
    } catch (error) {
        return res.status(400).json({ message: error.message });
    }


}

// create new student
async function handleCreateStudent(req, res) {
    try {
        const student = new Student(req.body);
        const savedStudent = await student.save();

        return res.status(201).json(savedStudent);
    } catch (error) {
        return res.status(400).json({ message: error.message });
    }
}


//update student
async function handleUpdateStudent(req, res) {
    try {
        const updatedStudent = await Student.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!updatedStudent) {
            return res.status(404).json({ message: "Student not found" });
        }

        return res.status(200).json(updatedStudent);
    } catch (error) {
        return res.status(400).json({ message: error.message });
    }
}

// DELETE student
async function handleDeleteStudent(req, res) {
    try {

        const deletedStudent = await Student.findByIdAndDelete(req.params.id);

        if (!deletedStudent) {
            return res.status(404).json({ message: "Student not found" });
        }


        return res.status(200).json({ message: "Student deleted successfully" });
    } catch (error) {
        return res.status(400).json({ message: error.message });
    }
}

module.exports = {
    handleGetAllStudents,
    handleGetStudentById,
    handleCreateStudent,
    handleUpdateStudent,
    handleDeleteStudent,
};