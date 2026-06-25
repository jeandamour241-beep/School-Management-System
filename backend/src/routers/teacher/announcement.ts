import { Router } from "express";

import { authMiddleware } from "../../middlewares/authMiddleware.js";
import { roleMiddleware } from "../../middlewares/roleMiddleware.js";

import { getTeacherAnnouncements } from "../../controllers/teachers/teacherAnnouncement.js";

const teacherAnnouncementRouter = Router();

teacherAnnouncementRouter.get(
  "/",
  authMiddleware,
  roleMiddleware("TEACHER"),
  getTeacherAnnouncements,
);

export default teacherAnnouncementRouter;