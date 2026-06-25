import { Router } from "express";

import { authMiddleware } from "../../middlewares/authMiddleware.js";
import { roleMiddleware } from "../../middlewares/roleMiddleware.js";

import {
  createAnnouncement,
  getAllAnnouncements,
  toggleAnnouncement,
} from "../../controllers/admin/announcementController.js";

const adminAnnouncementRouter = Router();

adminAnnouncementRouter.post(
  "/create",
  authMiddleware,
  roleMiddleware("ADMIN"),
  createAnnouncement,
);

adminAnnouncementRouter.get(
  "/all",
  authMiddleware,
  roleMiddleware("ADMIN"),
  getAllAnnouncements,
);

adminAnnouncementRouter.patch(
  "/:id/toggle",
  authMiddleware,
  roleMiddleware("ADMIN"),
  toggleAnnouncement,
);


export default adminAnnouncementRouter;
