import { Router } from "express";

import { authMiddleware } from "../../middlewares/authMiddleware.js";
import { roleMiddleware } from "../../middlewares/roleMiddleware.js";

import {
  getAttendanceClasses,
  getClassTeachersAttendance,
  getAttendanceByTeacher,
  getSingleAttendance,
} from "../../controllers/admin/attendanceHistory.js";

const router = Router();

router.get(
  "/classes",
  authMiddleware,
  roleMiddleware("ADMIN"),
  getAttendanceClasses,
);

router.get(
  "/class/:classId/teachers",
  authMiddleware,
  roleMiddleware("ADMIN"),
  getClassTeachersAttendance,
);

router.get(
  "/class/:classId/teacher/:teacherId",
  authMiddleware,
  roleMiddleware("ADMIN"),
  getAttendanceByTeacher,
);

router.get(
  "/details/:attendanceId",
  authMiddleware,
  roleMiddleware("ADMIN"),
  getSingleAttendance,
);

export default router;
