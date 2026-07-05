package com.management.student.service;

import com.management.student.dto.AttendanceRequest;
import com.management.student.dto.AttendanceResponse;

import java.time.LocalDate;
import java.util.List;

public interface AttendanceService {

    List<AttendanceResponse> markAttendance(List<AttendanceRequest> requests);

    List<AttendanceResponse> getAttendanceByDate(LocalDate date);

    List<AttendanceResponse> getAttendanceByStudent(Long studentId);

}
