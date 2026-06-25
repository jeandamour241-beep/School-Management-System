import { Router } from "express";
import { authMiddleware } from "../../middlewares/authMiddleware.js";
import { roleMiddleware } from "../../middlewares/roleMiddleware.js";
import {
  getStudentResults,
  getQuizSolution,
  getStudentSolution,
} from "../../controllers/students/resultHistory.js";

const resultHistoryRouter = Router();

resultHistoryRouter.get(
  "/",
  authMiddleware,
  roleMiddleware("STUDENT"),
  getStudentResults,
);

resultHistoryRouter.get(
  "/:studentQuizId",
  authMiddleware,
  roleMiddleware("STUDENT"),
  getQuizSolution,
);

resultHistoryRouter.get(
  "/solution/:studentQuizId",
  authMiddleware,
  roleMiddleware("STUDENT"),
  getStudentSolution,
);

export default resultHistoryRouter;
