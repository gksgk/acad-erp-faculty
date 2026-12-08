# Academic ERP — Database Design

## 1. Project scope

This database supports Use Case 3.2: Faculty Details Modify.

Administrators can modify existing faculty details, change departments,
update course assignments, and replace photographs.

Faculty users can view only their own profile, photograph, and assigned
courses.

## 2. Entities

| Entity | Purpose |
|---|---|
| Department | Stores department names and capacities |
| Employee | Stores faculty details and the photograph filename |
| Course | Stores course codes, names, and academic details |
| FacultyCourse | Links faculty members to assigned courses |
| AppUser | Links authorised Google accounts to application roles and faculty records |

## 3. Relationships

### Department and Employee

One department can have many employees.
Each employee belongs to exactly one department.

Foreign key:
employees.department_id → departments.department_id

### Employee and Course

Employees and courses have a many-to-many relationship, represented by
faculty_courses.

An employee can have zero or more assigned courses.
A course can be assigned to zero or more employees.

Foreign keys:
faculty_courses.employee_id → employees.id
faculty_courses.course_id → courses.course_id

The pair (employee_id, course_id) is unique, preventing duplicate
assignments.

### AppUser and Employee

An application account can be linked to at most one employee.
An employee can be linked to at most one application account.

FACULTY accounts must have an employee link.
ADMIN accounts may have no employee link.

Foreign key:
app_users.employee_id → employees.id

## 4. Employee identity

The employees table uses two separate identifiers:

- id: permanent internal numeric primary key
- employee_id: editable, unique business identifier, such as FAC001

All relationships reference employees.id.

This allows administrators to modify employee_id without breaking
course assignments or the faculty account's profile link.

## 5. Photograph storage

Photographs are stored in the backend's configured upload directory.

employees.photograph_path stores the generated filename.
Image bytes are not stored in MySQL.

Photographs are retrieved through role-protected API endpoints.

## 6. Relational schema

**departments**

| Column | Type | Rule |
|---|---|---|
| department_id | BIGINT | Primary key, auto increment |
| name | VARCHAR(100) | Required, unique |
| capacity | INT | Optional, zero or greater |

**employees**

| Column | Type | Rule |
|---|---|---|
| id | BIGINT | Primary key, auto increment |
| employee_id | VARCHAR(30) | Required, unique, editable |
| first_name | VARCHAR(100) | Required |
| last_name | VARCHAR(100) | Required |
| email | VARCHAR(254) | Required, unique |
| title | VARCHAR(100) | Required |
| photograph_path | VARCHAR(500) | Optional, generated photograph filename |
| department_id | BIGINT | Required, foreign key to departments |

**courses**

| Column | Type | Rule |
|---|---|---|
| course_id | BIGINT | Primary key, auto increment |
| course_code | VARCHAR(30) | Required, unique |
| name | VARCHAR(150) | Required |
| description | TEXT | Optional |
| year | INT | Optional |
| term | VARCHAR(30) | Optional |
| credits | INT | Optional, greater than zero |
| capacity | INT | Optional, zero or greater |

**faculty_courses**

| Column | Type | Rule |
|---|---|---|
| id | BIGINT | Primary key, auto increment |
| employee_id | BIGINT | Required, foreign key to employees.id |
| course_id | BIGINT | Required, foreign key to courses.course_id |

The pair `(employee_id, course_id)` is unique.

**app_users**

| Column | Type | Rule |
|---|---|---|
| id | BIGINT | Primary key, auto increment |
| login_email | VARCHAR(254) | Required, unique |
| google_subject | VARCHAR(255) | Optional, unique |
| role | VARCHAR(20) | Required; ADMIN or FACULTY |
| employee_id | BIGINT | Optional, unique foreign key to employees.id |

A FACULTY account must have an `employee_id`. All foreign keys use
`ON DELETE RESTRICT` and `ON UPDATE RESTRICT`.

## 7. SQL scripts

Run these files in order on a fresh `academic_erp` database:

1. `database/create_tables.sql` — creates the five tables.
2. `database/alter_tables.sql` — adds unique rules, checks, and foreign keys.
3. `database/insert_data.sql` — inserts sample departments, faculty,
   courses, assignments, and placeholder application accounts.

The application uses `spring.jpa.hibernate.ddl-auto=validate`, so the
SQL scripts define the schema and Hibernate checks that it matches the
entities.

## 8. Use Case 3.2 update flow

1. An ADMIN selects an existing faculty member.
2. The backend validates the submitted details, department, and course IDs.
3. It updates the employee row using the permanent internal `id`.
4. In the same database transaction, it replaces that employee’s course
   assignments. A failure rolls the transaction back.
5. A photograph is uploaded through a separate request. The file receives
   a generated name, which is stored in `employees.photograph_path`.
6. The updated profile can then be viewed by an ADMIN or by the linked
   FACULTY account.

Changing `employees.employee_id` does not change `employees.id`, so the
faculty-course and application-account references remain valid.

## 9. Constraints and error cases

- Duplicate employee IDs and faculty emails are rejected.
- Duplicate faculty-course assignments are rejected.
- A department or course must exist before it can be referenced.
- Faculty names, employee ID, email, and title are required.
- A FACULTY application account must link to an employee.
- Photograph uploads accept valid JPG or PNG files up to 2 MB.
- A FACULTY user can read their own record but cannot use ADMIN APIs.

## 10. Source files

The executable schema and seed data are maintained in:

- `database/create_tables.sql`
- `database/alter_tables.sql`
- `database/insert_data.sql`

The entity classes are under
`backend/src/main/java/com/academic/backend/entity`.