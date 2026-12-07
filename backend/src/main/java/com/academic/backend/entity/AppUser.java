package com.academic.backend.entity;

import jakarta.persistence.*;
import lombok.AccessLevel;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Table(name = "app_users")
@Getter
@Setter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
public class AppUser {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id")
    @Setter(AccessLevel.NONE)
    private Long id;

    @Column(name = "login_email", nullable = false, length = 254)
    private String loginEmail;

    @Column(name = "google_subject", length = 255)
    private String googleSubject;

    @Enumerated(EnumType.STRING)
    @Column(name = "role", nullable = false, length = 20,
            columnDefinition = "VARCHAR(20)")
    private Role role;

    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "employee_id", unique = true)
    private Employee employee;
}