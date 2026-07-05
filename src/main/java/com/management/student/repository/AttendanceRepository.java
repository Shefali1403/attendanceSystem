package com.management.student.repository;

import com.management.student.entity.Attendance;
import com.management.student.entity.AttendanceStatus;
import com.management.student.entity.Student;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

public interface AttendanceRepository extends JpaRepository<Attendance, Long> {

    List<Attendance> findByDate(LocalDate date);

    List<Attendance> findByStudent(Student student);

    boolean existsByStudentAndDate(Student student, LocalDate date);

    long countByDateAndStatus(LocalDate date, AttendanceStatus status);
    Optional<Attendance> findByStudentAndDate(Student student, LocalDate date);

}
