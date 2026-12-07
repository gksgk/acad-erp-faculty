USE academic_erp;

START TRANSACTION;

INSERT INTO departments (department_id, name, capacity)
VALUES
    (1, 'Computer Science', 50),
    (2, 'Electrical Engineering', 40),
    (3, 'Mathematics', 30);

INSERT INTO employees (
    id,
    employee_id,
    first_name,
    last_name,
    email,
    title,
    photograph_path,
    department_id
)
VALUES
    (
        1,
        'FAC001',
        'Aditi',
        'Sharma',
        'aditi@example.edu',
        'Associate Professor',
        NULL,
        1
    ),
    (
        2,
        'FAC002',
        'Rohan',
        'Mehta',
        'rohan@example.edu',
        'Assistant Professor',
        NULL,
        2
    ),
    (
        3,
        'FAC003',
        'Neha',
        'Kapoor',
        'neha@example.edu',
        'Professor',
        NULL,
        3
    );


INSERT INTO courses (
    course_id,
    course_code,
    name,
    description,
    year,
    term,
    credits,
    capacity
)
VALUES
    (
        1,
        'CS201',
        'Database Systems',
        'Relational databases, SQL and database design.',
        2026,
        'Semester 1',
        4,
        60
    ),
    (
        2,
        'CS302',
        'Software Engineering',
        'Software design, development and maintenance.',
        2026,
        'Semester 1',
        4,
        60
    ),
    (
        3,
        'EE201',
        'Circuit Analysis',
        'Fundamentals of electrical circuits.',
        2026,
        'Semester 1',
        4,
        50
    ),
    (
        4,
        'MA201',
        'Linear Algebra',
        'Matrices, vector spaces and linear transformations.',
        2026,
        'Semester 1',
        3,
        50
    );

INSERT INTO faculty_courses (employee_id, course_id)
VALUES
    (1, 1),
    (1, 2),
    (2, 3),
    (3, 4);


INSERT INTO app_users (
    login_email,
    google_subject,
    role,
    employee_id
)
VALUES
    (
        'admin@example.invalid',
        NULL,
        'ADMIN',
        NULL
    ),
    (
        'faculty@example.invalid',
        NULL,
        'FACULTY',
        1
    );

COMMIT;

