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