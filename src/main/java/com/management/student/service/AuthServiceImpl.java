package com.management.student.service;
import com.management.student.dto.AuthResponse;
import com.management.student.dto.LoginRequest;
import com.management.student.dto.RegisterRequest;
import com.management.student.entity.Teacher;
import com.management.student.repository.TeacherRepository;
import com.management.student.security.JwtUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AuthServiceImpl implements AuthService {

    private final TeacherRepository teacherRepository;
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;
    private final UserDetailsService userDetailsService;
    private final JwtUtil
            jwtUtil;

    @Override
    public AuthResponse register(RegisterRequest request) {

        if (teacherRepository.existsByEmail(request.getEmail())) {
            throw new RuntimeException("Email already exists");
        }

        Teacher teacher = Teacher.builder()
                .name(request.getName())
                .email(request.getEmail())
                .password(passwordEncoder.encode(request.getPassword()))
                .build();

        teacherRepository.save(teacher);

        UserDetails userDetails =
                userDetailsService.loadUserByUsername(teacher.getEmail());

        String token = jwtUtil.generateToken(userDetails);

        return new AuthResponse(
                token,
                "Teacher Registered Successfully",
                teacher.getName()
        );
    }

    @Override
    public AuthResponse login(LoginRequest request) {

        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        request.getEmail(),
                        request.getPassword()
                )
        );

        UserDetails userDetails =
                userDetailsService.loadUserByUsername(request.getEmail());

        Teacher teacher = teacherRepository
                .findByEmail(request.getEmail())
                .orElseThrow(() -> new RuntimeException("Teacher not found"));

        String token = jwtUtil.generateToken(userDetails);

        return new AuthResponse(
                token,
                "Login Successful",
                teacher.getName()
        );
    }
}
