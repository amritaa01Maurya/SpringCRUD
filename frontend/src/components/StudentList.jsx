import React from "react";

const StudentList = ({ students, fetchStudents, setEditingStudent }) => {

    const handleDelete = async (id) => {
        await fetch(`http://localhost:8080/api/students/${id}`, {
            method: "DELETE",
        });
        fetchStudents();
    };

    return (
        <div className="space-y-3">
            {students.length === 0 && (
                <p className="text-center text-gray-400">No students found</p>
            )}
            {students.map((s) => (
                <div
                    key={s.id}
                    className="flex justify-between items-center p-3 border rounded-md shadow-sm"
                >
                    <div>
                        <p className="font-medium">{s.name}</p>
                        <p className="text-sm text-gray-500">{s.email}</p>
                        <p className="text-sm text-gray-400">{s.course}</p>
                    </div>

                    <div className="space-x-2">
                        <button
                            onClick={() => setEditingStudent(s)}
                            className="px-3 py-1 text-sm border rounded-md hover:bg-gray-100"
                        >
                            Edit
                        </button>

                        <button
                            onClick={() => handleDelete(s.id)}
                            className="px-3 py-1 text-sm border rounded-md text-red-500 hover:bg-red-50"
                        >
                            Delete
                        </button>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default StudentList;