import {Router} from 'express';
import { authMiddleware } from '../../middlewares/authMiddleware.js';
import { roleMiddleware } from '../../middlewares/roleMiddleware.js';
import { createAttendance, getClassesForAttendance, getSingleAttendance, getStudentsForAttendance, getTeacherAttendanceHistory } from '../../controllers/teachers/attendance.js';

const attendanceRouter = Router();

attendanceRouter.post('/create', authMiddleware, roleMiddleware("TEACHER"), createAttendance);
attendanceRouter.get('/class/:classId/students', authMiddleware, roleMiddleware("TEACHER"), getStudentsForAttendance);
attendanceRouter.get("/classes", authMiddleware, roleMiddleware("TEACHER"), getClassesForAttendance);
attendanceRouter.get("/history", authMiddleware, roleMiddleware("TEACHER"), getTeacherAttendanceHistory);
attendanceRouter.get("/details/:attendanceId", authMiddleware, roleMiddleware("TEACHER"), getSingleAttendance);

export default attendanceRouter;