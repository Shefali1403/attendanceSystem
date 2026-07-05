package com.management.student.dto;
import com.management.student.entity.AttendanceStatus;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;

import java.time.LocalDate;

@Data
@Builder
@AllArgsConstructor
public class AttendanceResponse {

    private Long id;

    private String studentName;

    private LocalDate date;

    private AttendanceStatus status;
}
