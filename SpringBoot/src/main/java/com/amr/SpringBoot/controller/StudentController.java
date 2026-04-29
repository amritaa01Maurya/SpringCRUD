package com.amr.SpringBoot.controller;


import com.amr.SpringBoot.entity.Student;
import com.amr.SpringBoot.service.StudentService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/api/students")
public class StudentController {

    private final StudentService service;

    public StudentController(StudentService service) {
        this.service = service;
    }

    @PostMapping
    public String create(@RequestBody Student student) {
        service.createStudent(student);
        return "Student created successfully.";
    }

    @GetMapping
    public List<Student> getAll() {
        return service.getAllStudents();
    }

    @GetMapping("/{id}")
    public Student getById(@PathVariable int id) {
        return service.getStudentById(id);
    }

    @PutMapping("/{id}")
    public String update(@PathVariable int id, @RequestBody Student student) {
        service.updateStudent(id, student);
        return "Student data updated.";
    }

    @DeleteMapping("/{id}")
    public String delete(@PathVariable int id) {
        service.deleteStudent(id);
        return "Student data deleted.";
    }
}
