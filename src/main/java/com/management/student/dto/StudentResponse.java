package com.management.student.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;

@Data
@AllArgsConstructor
@Builder
public class StudentResponse {

    private Long id;

    private String name;

    private String email;

    private String phone;

    private String course;
}