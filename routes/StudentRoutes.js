import { Router } from "express";
import StudentController from "../controllers/StudentController.js";
const StudentRouter = Router();
StudentRouter.get('/', StudentController.getAllStudent);
StudentRouter.post('/', StudentController.createStudent);
StudentRouter.delete('/:id', StudentController.deleteStudent);
StudentRouter.put('/:id', StudentController.updateStudents);
StudentRouter.patch('/:id', StudentController.updateStudent)
export default StudentRouter;
