package com.management.student.service;


import com.management.student.dto.AuthResponse;
import com.management.student.dto.LoginRequest;
import com.management.student.dto.RegisterRequest;

public interface AuthService {

    AuthResponse register(RegisterRequest request);

    AuthResponse login(LoginRequest request);

}