import {Router} from 'express';
import { roleMiddleware } from '../../middlewares/roleMiddleware.js';
import { authMiddleware } from '../../middlewares/authMiddleware.js';
import { createQuiz, deleteQuiz, getQuizResults, getTeacherQuizzes, toggleQuizAvailability, updateQuiz, getQuizById } from '../../controllers/teachers/quiz.js';

const quizRouter = Router();

quizRouter.post("/add", authMiddleware, roleMiddleware("TEACHER"), createQuiz);
quizRouter.put("/edit/:id", authMiddleware, roleMiddleware("TEACHER"), updateQuiz);
quizRouter.delete("/delete/:id", authMiddleware, roleMiddleware("TEACHER"), deleteQuiz);
quizRouter.post("/toggle/:id", authMiddleware, roleMiddleware("TEACHER"), toggleQuizAvailability);
quizRouter.get("/results/:id", authMiddleware, roleMiddleware("TEACHER"), getQuizResults);
quizRouter.get("/list", authMiddleware, roleMiddleware("TEACHER"), getTeacherQuizzes);
quizRouter.get("/list/:id", authMiddleware, roleMiddleware("TEACHER"), getQuizById);

export default quizRouter;