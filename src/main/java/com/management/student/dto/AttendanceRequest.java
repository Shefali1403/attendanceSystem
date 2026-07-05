package com.management.student.dto;

import com.management.student.entity.AttendanceStatus;
import lombok.Data;

import java.time.LocalDate;

@Data
public class AttendanceRequest {

    private Long studentId;

    private LocalDate date;

    private AttendanceStatus status;
}
