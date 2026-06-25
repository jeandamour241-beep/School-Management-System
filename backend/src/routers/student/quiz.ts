import { Router } from "express";

import {
  getAvailableQuizzes,
  getQuiz,
  submitQuiz,
  getSingleResult,
} from "../../controllers/students/quiz.js";

import { authMiddleware } from "../../middlewares/authMiddleware.js";

import { roleMiddleware } from "../../middlewares/roleMiddleware.js";

const studentQuizRouter = Router();

studentQuizRouter.get(
  "/list",

  authMiddleware,

  roleMiddleware("STUDENT"),

  getAvailableQuizzes,
);

studentQuizRouter.get(
  "/:id",

  authMiddleware,

  roleMiddleware("STUDENT"),

  getQuiz,
);

studentQuizRouter.post(
  "/submit/:id",

  authMiddleware,

  roleMiddleware("STUDENT"),

  submitQuiz,
);

studentQuizRouter.get(
  "/results/:id",

  authMiddleware,

  roleMiddleware("STUDENT"),

  getSingleResult,
);

export default studentQuizRouter;
