import { Router } from "express";

import { authMiddleware } from "../../middlewares/authMiddleware.js";
import { roleMiddleware } from "../../middlewares/roleMiddleware.js";

import { getStudentAnnouncements } from "../../controllers/students/studentAnnouncement.js";

const studentAnnouncementRouter = Router();

studentAnnouncementRouter.get(
  "/",
  authMiddleware,
  roleMiddleware("STUDENT"),
  getStudentAnnouncements,
);

export default studentAnnouncementRouter;