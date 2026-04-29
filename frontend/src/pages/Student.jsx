import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import StudentList from "../components/StudentList";
import StudentForm from "../components/StudentForm";

const Student = () => {
    const [students, setStudents] = useState([]);
    const [editingStudent, setEditingStudent] = useState(null);
    const navigate = useNavigate();

    const fetchStudents = async () => {
        const res = await fetch("http://localhost:8080/api/students");
        const data = await res.json();
        setStudents(data);
    };

    useEffect(() => {
        fetchStudents();
    }, []);

    return (
        <div className="max-w-2xl mx-auto bg-white p-6 rounded-xl shadow-md">
            <div className="flex justify-between items-center mb-4">
                <h1 className="text-xl font-semibold">Student List</h1>
                <button
                    onClick={() => navigate("/")}
                    className="text-sm border px-3 py-1 rounded-md hover:bg-gray-100"
                >
                    ← Back
                </button>
            </div>

            {/* edit data */}
            {editingStudent && (
                <StudentForm
                    fetchStudents={fetchStudents}
                    editingStudent={editingStudent}
                    setEditingStudent={setEditingStudent}
                />
            )}

            <StudentList
                students={students}
                fetchStudents={fetchStudents}
                setEditingStudent={setEditingStudent}
            />
        </div>
    );
};

export default Student;