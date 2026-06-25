import { Router } from "express";
import { authMiddleware } from "../../middlewares/authMiddleware.js";
import { createTeacher, deleteTeacher, getTeachers, updateTeacher } from "../../controllers/admin/teacher.js";
import { roleMiddleware } from "../../middlewares/roleMiddleware.js";

const teacherRouter = Router();

teacherRouter.post("/add", authMiddleware, roleMiddleware("ADMIN"), createTeacher);
teacherRouter.get("/list", authMiddleware, roleMiddleware("ADMIN"), getTeachers);
teacherRouter.put('/update/:id', authMiddleware, roleMiddleware("ADMIN"), updateTeacher);
teacherRouter.delete('/delete/:id', authMiddleware, roleMiddleware("ADMIN"), deleteTeacher);

export default teacherRouter;