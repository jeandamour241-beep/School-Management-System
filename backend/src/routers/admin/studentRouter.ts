import {Router} from "express";
import { authMiddleware } from "../../middlewares/authMiddleware.js";
import { createStudent, deleteStudent, getStudent, updateStudent } from "../../controllers/admin/student.js";
import { roleMiddleware } from "../../middlewares/roleMiddleware.js";

const studentRouter = Router();

studentRouter.post("/add", authMiddleware, roleMiddleware("ADMIN"), createStudent);
studentRouter.get("/list", authMiddleware, roleMiddleware("ADMIN"), getStudent);
studentRouter.put("/update/:id", authMiddleware, roleMiddleware("ADMIN"), updateStudent);
studentRouter.delete("/delete/:id", authMiddleware, roleMiddleware("ADMIN"), deleteStudent);

export default studentRouter;