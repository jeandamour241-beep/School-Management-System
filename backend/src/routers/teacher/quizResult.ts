import { Router } from "express";
import { authMiddleware } from "../../middlewares/authMiddleware.js";
import { roleMiddleware } from "../../middlewares/roleMiddleware.js";
import {
  getClassQuizzes,
  getQuizResults,
  getResultClasses,
} from "../../controllers/teachers/quizResult.js";

const getResultRouter = Router();

getResultRouter.get(
  "/classes",
  authMiddleware,
  roleMiddleware("TEACHER"),
  getResultClasses,
);

getResultRouter.get(
  "/class/:classId",
  authMiddleware,
  roleMiddleware("TEACHER"),
  getClassQuizzes,
);

getResultRouter.get(
  "/quiz/:quizId",
  authMiddleware,
  roleMiddleware("TEACHER"),
  getQuizResults,
);

export default getResultRouter;
