USE academic_erp;

CREATE TABLE departments (
    department_id BIGINT NOT NULL AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    capacity INT,
    PRIMARY KEY (department_id)
) ENGINE=InnoDB;

CREATE TABLE employees (
    id BIGINT NOT NULL AUTO_INCREMENT,
    employee_id VARCHAR(30) NOT NULL,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    email VARCHAR(254) NOT NULL,
    title VARCHAR(100) NOT NULL,
    photograph_path VARCHAR(500),
    department_id BIGINT NOT NULL,
    PRIMARY KEY (id)
) ENGINE=InnoDB;

CREATE TABLE courses (
    course_id BIGINT NOT NULL AUTO_INCREMENT,
    course_code VARCHAR(30) NOT NULL,
    name VARCHAR(150) NOT NULL,
    description TEXT,
    year INT,
    term VARCHAR(30),
    credits INT,
    capacity INT,
    PRIMARY KEY (course_id)
) ENGINE=InnoDB;

CREATE TABLE faculty_courses (
    id BIGINT NOT NULL AUTO_INCREMENT,
    employee_id BIGINT NOT NULL,
    course_id BIGINT NOT NULL,
    PRIMARY KEY (id)
) ENGINE=InnoDB;

CREATE TABLE app_users (
    id BIGINT NOT NULL AUTO_INCREMENT,
    login_email VARCHAR(254) NOT NULL,
    google_subject VARCHAR(255),
    role VARCHAR(20) NOT NULL,
    employee_id BIGINT,
    PRIMARY KEY (id)
) ENGINE=InnoDB;

