package com.management.student.security;
import com.management.student.entity.Teacher;
import com.management.student.repository.TeacherRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.userdetails.*;
import org.springframework.stereotype.Service;


import java.util.Collections;

@Service
@RequiredArgsConstructor
public class CustomUserDetailsService implements UserDetailsService {

    private final TeacherRepository teacherRepository;

    @Override
    public UserDetails loadUserByUsername(String email)
            throws UsernameNotFoundException {

        Teacher teacher = teacherRepository.findByEmail(email)
                .orElseThrow(() ->
                        new UsernameNotFoundException("Teacher not found"));

        return new User(
                teacher.getEmail(),
                teacher.getPassword(),
                Collections.emptyList()
        );
    }
}