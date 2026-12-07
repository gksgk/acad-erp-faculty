package com.academic.backend.repository;

import com.academic.backend.entity.AppUser;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface AppUserRepository
        extends JpaRepository<AppUser, Long> {

    @EntityGraph(attributePaths = "employee")
    Optional<AppUser> findByLoginEmailIgnoreCase(String loginEmail);

    @EntityGraph(attributePaths = "employee")
    Optional<AppUser> findByGoogleSubject(String googleSubject);
}