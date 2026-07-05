package com.management.student.controller;
import com.management.student.dto.AttendanceRequest;
import com.management.student.dto.AttendanceResponse;
import com.management.student.service.AttendanceService;
import lombok.RequiredArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/attendance")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:5173")
public class AttendanceController {

    private final AttendanceService attendanceService;

    // Mark Attendance
    @PostMapping
    public List<AttendanceResponse> markAttendance(
            @RequestBody List<AttendanceRequest> requests) {

        return attendanceService.markAttendance(requests);
    }

    // Get Attendance By Date
    @GetMapping("/date/{date}")
    public List<AttendanceResponse> getAttendanceByDate(
            @PathVariable
            @DateTimeFormat(iso = DateTimeFormat.ISO.DATE)
            LocalDate date) {

        return attendanceService.getAttendanceByDate(date);
    }

    // Get Attendance History Of Student
    @GetMapping("/student/{studentId}")
    public List<AttendanceResponse> getAttendanceByStudent(
            @PathVariable Long studentId) {

        return attendanceService.getAttendanceByStudent(studentId);
    }

}
