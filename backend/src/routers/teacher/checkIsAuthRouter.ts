import {Router} from "express";
import { authMiddleware } from "../../middlewares/authMiddleware.js";
import { roleMiddleware } from "../../middlewares/roleMiddleware.js";
import { isTeacherAuthenticated } from "../../controllers/teachers/checkIsAuth.js";

const teacherCheckIsAuthRouter = Router();

teacherCheckIsAuthRouter.post('/check-is-auth', authMiddleware, roleMiddleware("TEACHER"), isTeacherAuthenticated);

export default teacherCheckIsAuthRouter;