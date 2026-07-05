package com.management.student.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;

@Data
@Builder
@AllArgsConstructor
public class DashboardResponse {

    private long totalStudents;

    private long presentStudents;

    private long absentStudents;
}