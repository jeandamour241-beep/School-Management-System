import { Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import LoginAdmin from "./pages/admin/Login";
import TeacherLayout from "./pages/teacher/Layout";
import DashboardTeacher from "./pages/teacher/Home";
import StudentLayout from "./pages/student/Layout";
import DashboardStudent from "./pages/student/Home";
import AdminLayout from "./pages/admin/Layout";
import DashboardAdmin from "./pages/admin/Home";
import { ToastContainer } from "react-toastify";
import Teacher from "./pages/admin/Teacher";
import Class from "./pages/admin/Class";
import Student from "./pages/admin/Student";
import CreateQuiz from "./pages/teacher/quizzes/CreateQuiz";
import QuizControl from "./pages/teacher/quizzes/QuizControl";
import QuizDetails from "./pages/teacher/quizzes/QuizDetails";
import TakeQuiz from "./pages/student/quizzes/TakeQuiz";
import StudentQuiz from "./pages/student/quizzes/StudentQuiz";
import QuizInstructions from "./pages/student/quizzes/QuizInstructions";
import QuizResults from "./pages/student/quizzes/QuizResults";
import Attendance from "./pages/teacher/attendances/Attendance";
import TakeAttendance from "./pages/teacher/attendances/TakeAttendance";
import AttendanceHistory from "./pages/admin/attendance/AttendanceHistory";
import AttendanceTeachers from "./pages/admin/attendance/AttendanceTeachers";
import AttendanceDates from "./pages/admin/attendance/AttendanceDates";
import AttendanceDetail from "./pages/admin/attendance/AttendanceDetail";
import TeacherAttendanceDetails from "./pages/teacher/attendances/TeacherAttendanceDetails";
import TeacherAttendanceHistory from "./pages/teacher/attendances/TeacherAttendanceHistory";
import ResultClasses from "./pages/teacher/results/ResultClasses";
import ClassQuizzes from "./pages/teacher/results/ClassQuizzes";
import QuizResult from "./pages/teacher/results/QuizResults";
import QuizSolution from "./pages/student/results/QuizSolution";
import ResultHistory from "./pages/student/results/ResultHistory";
import StudentSolution from "./pages/student/results/StudentSolution";
import CreateAnnouncement from "./pages/admin/announcement/CreateAnnouncement";
import AnnouncementList from "./pages/admin/announcement/AnnouncementList";
import StudentAnnouncements from "./pages/student/announcement/StudentAnnouncements";
import TeacherAnnouncements from "./pages/teacher/announcement/TeacherAnnouncements";
import FullscreenViolation from "./pages/student/quizzes/FullscreenViolation";
import AutoSubmitting from "./pages/student/quizzes/AutoSubmitting";

const App = () => {
  return (
    <div>
      <ToastContainer />
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/admin/login" element={<LoginAdmin />} />
        <Route element={<TeacherLayout />}>
          <Route path="/teacher/dashboard" element={<DashboardTeacher />} />
          <Route path="/teacher/quizzes" element={<QuizControl />} />
          <Route path="/teacher/quizzes/:id" element={<QuizDetails />} />
          <Route path="/teacher/quizzes/create" element={<CreateQuiz />} />
          <Route path="/teacher/attendance" element={<Attendance />} />
          <Route path="/teacher/attendance/:classId" element={<TakeAttendance />} />
          <Route path="/teacher/attendance/history" element={<TeacherAttendanceHistory />} />
          <Route path="/teacher/attendance/details/:attendanceId" element={<TeacherAttendanceDetails />} />
          <Route path="/teacher/results/classes" element={<ResultClasses />} />
          <Route path="/teacher/results/class/:classId" element={<ClassQuizzes />} />
          <Route path="/teacher/results/quiz/:quizId" element={<QuizResult />} />

          {/* <Route
            path="/teacher/quizzes/:id/results"
            element={<QuizResults />}
          /> */}
          <Route path="/teacher/announcements" element={<TeacherAnnouncements />}/>
        </Route>
        <Route element={<StudentLayout />}>
          <Route path="/student/dashboard" element={<DashboardStudent />} />
          <Route path="/student/take/:id" element={<TakeQuiz />} />
          <Route path="/student/quizzes" element={<StudentQuiz />} />
          <Route path="/student/quiz/:id" element={<QuizInstructions />} />
          <Route path="/student/quiz/result/:id" element={<QuizResults />} />
          <Route path="/student/results" element={<ResultHistory />}/> 
          <Route path="/student/results/:id" element={<QuizSolution />} />
          <Route path="/student/results/solution/:studentQuizId" element={<StudentSolution />}/>
          <Route path="/student/announcements" element={<StudentAnnouncements />} />
          <Route path="/student/quiz/violation" element={<FullscreenViolation />} />
          <Route path="/student/quiz/submitting" element={<AutoSubmitting />}/>
        </Route>
        <Route element={<AdminLayout />}>
          <Route path="/admin/dashboard" element={<DashboardAdmin />} />
          <Route path="/admin/teachers" element={<Teacher />} />
          <Route path="/admin/classes" element={<Class />} />
          <Route path="/admin/students" element={<Student />} />
          <Route path="/admin/attendance" element={<AttendanceHistory />} />
          <Route path="/admin/attendance/class/:classId" element={<AttendanceTeachers />} />
          <Route path="/admin/attendance/class/:classId/teacher/:teacherId" element={<AttendanceDates />} />
          <Route path="/admin/attendance/details/:attendanceId" element={<AttendanceDetail />} />
          <Route path="/admin/announcements/create" element={<CreateAnnouncement />}/>
          <Route path="/admin/announcements" element={<AnnouncementList />}/>
        </Route>
      </Routes>
    </div>
  );
};

export default App;
