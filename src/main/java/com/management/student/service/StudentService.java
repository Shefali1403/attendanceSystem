package com.management.student.service;

import com.management.student.dto.StudentRequest;
import com.management.student.dto.StudentResponse;

import java.util.List;

public interface StudentService {

    StudentResponse addStudent(StudentRequest request);

    List<StudentResponse> getAllStudents();

    StudentResponse getStudentById(Long id);

    StudentResponse updateStudent(Long id, StudentRequest request);

    void deleteStudent(Long id);
}