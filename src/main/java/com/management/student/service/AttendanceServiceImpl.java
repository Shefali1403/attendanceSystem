package com.management.student.service;
import com.management.student.dto.AttendanceRequest;
import com.management.student.dto.AttendanceResponse;
import com.management.student.entity.Attendance;
import com.management.student.entity.Student;
import com.management.student.entity.Teacher;
import com.management.student.repository.AttendanceRepository;
import com.management.student.repository.StudentRepository;
import com.management.student.repository.TeacherRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

@Service
@RequiredArgsConstructor
public class AttendanceServiceImpl implements AttendanceService {

    private final AttendanceRepository attendanceRepository;
    private final StudentRepository studentRepository;
    private final TeacherRepository teacherRepository;

    @Override
    public List<AttendanceResponse> markAttendance(List<AttendanceRequest> requests) {

        Authentication authentication =
                SecurityContextHolder.getContext().getAuthentication();

        String teacherEmail = authentication.getName();

        Teacher teacher = teacherRepository.findByEmail(teacherEmail)
                .orElseThrow(() -> new RuntimeException("Teacher not found"));

        List<AttendanceResponse> responses = new ArrayList<>();

        for (AttendanceRequest request : requests) {

            Student student = studentRepository.findById(request.getStudentId())
                    .orElseThrow(() -> new RuntimeException("Student not found"));

            Attendance attendance = attendanceRepository
                    .findByStudentAndDate(student, request.getDate())
                    .orElse(null);

            if (attendance == null) {

                attendance = Attendance.builder()
                        .student(student)
                        .teacher(teacher)
                        .date(request.getDate())
                        .status(request.getStatus())
                        .build();

            } else {

                // 🔥 UPDATE EXISTING RECORD
                attendance.setStatus(request.getStatus());
                attendance.setTeacher(teacher);
            }

            attendanceRepository.save(attendance);

            responses.add(
                    AttendanceResponse.builder()
                            .id(attendance.getId())
                            .studentName(student.getName())
                            .date(attendance.getDate())
                            .status(attendance.getStatus())
                            .build()
            );
        }

        return responses;
    }

    @Override
    public List<AttendanceResponse> getAttendanceByDate(LocalDate date) {

        return attendanceRepository.findByDate(date)
                .stream()
                .map(attendance -> AttendanceResponse.builder()
                        .id(attendance.getId())
                        .studentName(attendance.getStudent().getName())
                        .date(attendance.getDate())
                        .status(attendance.getStatus())
                        .build())
                .toList();
    }

    @Override
    public List<AttendanceResponse> getAttendanceByStudent(Long studentId) {

        Student student = studentRepository.findById(studentId)
                .orElseThrow(() -> new RuntimeException("Student not found"));

        return attendanceRepository.findByStudent(student)
                .stream()
                .map(attendance -> AttendanceResponse.builder()
                        .id(attendance.getId())
                        .studentName(student.getName())
                        .date(attendance.getDate())
                        .status(attendance.getStatus())
                        .build())
                .toList();
    }
}
