import express from 'express';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import authRouter from './routers/auth/authRouter.js';
import teacherRouter from './routers/admin/teacherRouter.js';
import studentRouter from './routers/admin/studentRouter.js';
import classRouter from './routers/admin/classRouter.js';
import teacherCheckIsAuthRouter from './routers/teacher/checkIsAuthRouter.js';
import studentCheckIsAuthRouter from './routers/student/checkIsAuthRouter.js';
import quizRouter from './routers/teacher/quizRouter.js';
import studentQuizRouter from './routers/student/quiz.js';
import attendanceRouter from './routers/teacher/attendance.js';
import attendanceHistoryRouter from './routers/admin/attendanceHistoryRouter.js';
import getResultRouter from './routers/teacher/quizResult.js';
import resultHistoryRouter from './routers/student/resultHistory.js';
import adminAnnouncementRouter from './routers/admin/announcement.js';
import studentAnnouncementRouter from './routers/student/announcement.js';
import teacherAnnouncementRouter from './routers/teacher/announcement.js';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));
app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true
}));

app.listen(PORT, () => console.log(`Server is running on port ${PORT}`));

app.use('/api/auth', authRouter);
app.use('/api/admin/teacher', teacherRouter);
app.use('/api/admin/student', studentRouter);
app.use('/api/admin/class', classRouter);
app.use('/api/teacher', teacherCheckIsAuthRouter);
app.use('/api/student', studentCheckIsAuthRouter);
app.use('/api/quiz', quizRouter);
app.use('/api/student/quiz', studentQuizRouter);
app.use('/api/teacher/attendance', attendanceRouter);
app.use("/api/admin/attendance", attendanceHistoryRouter);
app.use('/api/teacher/results', getResultRouter);
app.use('/api/student/results', resultHistoryRouter);
app.use("/api/admin/announcement", adminAnnouncementRouter);
app.use("/api/student/announcements", studentAnnouncementRouter);
app.use("/api/teacher/announcements", teacherAnnouncementRouter);