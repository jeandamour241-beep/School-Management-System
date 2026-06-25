import { Router } from "express";
import { authMiddleware } from "../../middlewares/authMiddleware.js";
import { roleMiddleware } from "../../middlewares/roleMiddleware.js";
import { isStudentAuthenticated } from "../../controllers/students/checkIsAuth.js";

const studentCheckIsAuthRouter = Router();

studentCheckIsAuthRouter.get('/check-is-auth', authMiddleware, roleMiddleware("STUDENT"), isStudentAuthenticated);

export default studentCheckIsAuthRouter;