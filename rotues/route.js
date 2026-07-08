const express = require('express');
const router = express.Router();
const studentController = require('../controller/controller');


router.get('/students', studentController.handleGetAllStudents);
router.get('/students/:id', studentController.handleGetStudentById);
router.post('/students', studentController.handleCreateStudent);
router.put('/students/:id', studentController.handleUpdateStudent);
router.delete('/students/:id', studentController.handleDeleteStudent);

module.exports = router;