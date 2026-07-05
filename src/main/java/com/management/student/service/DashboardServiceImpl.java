package com.management.student.service;

import com.management.student.dto.DashboardResponse;
import com.management.student.entity.AttendanceStatus;
import com.management.student.repository.AttendanceRepository;
import com.management.student.repository.StudentRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDate;

@Service
@RequiredArgsConstructor
public class DashboardServiceImpl implements DashboardService {

    private final StudentRepository studentRepository;
    private final AttendanceRepository attendanceRepository;

    @Override
    public DashboardResponse
    getDashboard() {

        long totalStudents = studentRepository.count();

        long presentStudents = attendanceRepository.countByDateAndStatus(
                LocalDate.now(),
                AttendanceStatus.PRESENT
        );

        long absentStudents = attendanceRepository.countByDateAndStatus(
                LocalDate.now(),
                AttendanceStatus.ABSENT
        );

        return DashboardResponse.builder()
                .totalStudents(totalStudents)
                .presentStudents(presentStudents)
                .absentStudents(absentStudents)
                .build();
    }
}
