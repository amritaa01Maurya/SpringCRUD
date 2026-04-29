package com.amr.SpringBoot.service;

import com.amr.SpringBoot.entity.Student;
import com.amr.SpringBoot.repository.StudentRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class StudentService {

    private final StudentRepository studentRepository;

    public StudentService(StudentRepository studentRepository) {
        this.studentRepository = studentRepository;
    }

    public int createStudent(Student student) {
        return studentRepository.save(student);
    }

    public List<Student> getAllStudents() {
        return studentRepository.findAll();
    }

    public Student getStudentById(int id) {
        return studentRepository.findById(id);
    }

    public int updateStudent(int id, Student student) {
        return studentRepository.update(id, student);
    }

    public int deleteStudent(int id) {
        return studentRepository.delete(id);
    }
}
