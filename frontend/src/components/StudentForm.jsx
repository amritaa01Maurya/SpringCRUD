import React, { useEffect } from "react";
import { useState } from "react";

const StudentForm = ({ fetchStudents, editingStudent, setEditingStudent }) => {
    const [student, setStudent] = useState({
        name: "",
        email: "",
        course: "",
    });

    // update

    useEffect(() => {
        if (editingStudent) {
            setStudent(editingStudent);
        }
    }, [editingStudent]);

    const handleChange = (e) => {
        setStudent({ ...student, [e.target.name]: e.target.value });
    };


    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            if (editingStudent) {
                await fetch(`http://localhost:8080/api/students/${editingStudent.id}`, {
                    method: "PUT",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(student),
                });
                setEditingStudent(null);
            } else {
                await fetch("http://localhost:8080/api/students", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(student),
                });
            }

            setStudent({ name: "", email: "", course: "" });
            if (fetchStudents) fetchStudents();
        } catch (error) {
            console.error("Error:", error);
        }
    };

    return (
        <form className="space-y-3 mb-6" onSubmit={handleSubmit}>
            <input className="w-full p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-gray-300"
                name="name" value={student.name} onChange={handleChange} placeholder="Name" />

            <input className="w-full p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-gray-300"
                name="email" value={student.email}
                onChange={handleChange}
                placeholder="Email" />

            <input className="w-full p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-gray-300"
                name="course" value={student.course}
                onChange={handleChange}
                placeholder="Course" />

            <button className="w-full bg-black text-white py-2 rounded-md hover:bg-gray-800 transition"
                type="submit">{editingStudent ? "Update" : "Add"}</button>
        </form>
    );
};

export default StudentForm;