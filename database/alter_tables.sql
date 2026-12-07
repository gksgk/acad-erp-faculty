USE academic_erp;

ALTER TABLE departments
    ADD CONSTRAINT uq_departments_name UNIQUE (name),
    ADD CONSTRAINT chk_departments_capacity
        CHECK (capacity IS NULL OR capacity >= 0);

ALTER TABLE employees
    ADD CONSTRAINT uq_employees_employee_id UNIQUE (employee_id),
    ADD CONSTRAINT uq_employees_email UNIQUE (email),
    ADD CONSTRAINT fk_employees_department
        FOREIGN KEY (department_id)
        REFERENCES departments (department_id)
        ON DELETE RESTRICT
        ON UPDATE RESTRICT;

ALTER TABLE courses
    ADD CONSTRAINT uq_courses_code UNIQUE (course_code),
    ADD CONSTRAINT chk_courses_credits
        CHECK (credits IS NULL OR credits > 0),
    ADD CONSTRAINT chk_courses_capacity
        CHECK (capacity IS NULL OR capacity >= 0);

ALTER TABLE faculty_courses
    ADD CONSTRAINT uq_faculty_courses_assignment
        UNIQUE (employee_id, course_id),
    ADD CONSTRAINT fk_faculty_courses_employee
        FOREIGN KEY (employee_id)
        REFERENCES employees (id)
        ON DELETE RESTRICT
        ON UPDATE RESTRICT,
    ADD CONSTRAINT fk_faculty_courses_course
        FOREIGN KEY (course_id)
        REFERENCES courses (course_id)
        ON DELETE RESTRICT
        ON UPDATE RESTRICT;

ALTER TABLE app_users
    ADD CONSTRAINT uq_app_users_login_email UNIQUE (login_email),
    ADD CONSTRAINT uq_app_users_google_subject UNIQUE (google_subject),
    ADD CONSTRAINT uq_app_users_employee UNIQUE (employee_id),
    ADD CONSTRAINT chk_app_users_role
        CHECK (role IN ('ADMIN', 'FACULTY')),
    ADD CONSTRAINT chk_app_users_faculty_link
        CHECK (role <> 'FACULTY' OR employee_id IS NOT NULL),
    ADD CONSTRAINT fk_app_users_employee
        FOREIGN KEY (employee_id)
        REFERENCES employees (id)
        ON DELETE RESTRICT
        ON UPDATE RESTRICT;

