import { useNavigate } from "react-router-dom";
import StudentForm from "../components/StudentForm";

const Home = () => {
  const navigate = useNavigate();

  const fetchStudents = () => {};

  return (
    <div className="max-w-xl mx-auto bg-white p-6 rounded-xl shadow-md">
      <h1 className="text-xl font-semibold mb-4">Add Student</h1>

      <StudentForm fetchStudents={fetchStudents} />

      <button
        onClick={() => navigate("/students")}
        className="mt-4 w-full border py-2 rounded-md hover:bg-gray-100"
      >
        View Student List
      </button>
    </div>
  );
};

export default Home;