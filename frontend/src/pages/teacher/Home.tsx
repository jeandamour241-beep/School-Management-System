import { useNavigate } from "react-router-dom";


const DashboardTeacher = () => {
    const navigate = useNavigate();
    return (
        <div className="flex justify-between items-center">
            <h1>Dashboard Teacher</h1>
            <p className="text-blue-600 hover:cursor-pointer" onClick={() => navigate("/teacher/quizzes")}>
                my quizzes
            </p>
        </div>
    );
}

export default DashboardTeacher;