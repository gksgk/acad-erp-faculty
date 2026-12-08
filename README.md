# Academic ERP — Faculty Management

ESD project implementing Use Case 3.2: Faculty Details Modify.
Modify all details of the faculty including employee id, photograph(do not save as blob) and courses (Drop Down Selection), accordingly update all referenced tables.

## Technology stack

- Frontend: React, Vite, JavaScript, CSS
- Backend: Spring Boot, Spring Security, Spring Data JPA
- Database: MySQL
- Authentication: Google OAuth 2.0 / OpenID Connect
- Build tools: npm and Maven
- Java: 21
- Lombok for entity accessors and constructor injection

## Features

### Admin

- View and search existing faculty.
- Modify employee ID, name, email, title, and department.
- Assign and remove courses.
- Upload or replace a JPG/PNG photograph up to 2 MB.
- View validation errors and save feedback.

### Faculty

- Sign in with an authorised Google account.
- View their own profile, photograph, and assigned courses.
- Access a read-only profile.

### Shared behaviour

- Google account selection during sign-in.
- Session-based authentication and application logout.
- Backend role-based access restrictions.
- CSRF protection for state-changing requests.
- Unsaved-change warnings in the edit flow.

Faculty creation and deletion are outside this project's scope.

## Project structure

```text
acad-erp-faculty/
├── frontend/    React application
├── backend/     Spring Boot application
├── database/    Schema, constraints, and sample data
└── README.md
```

## Database design

The application uses five tables:

- departments
- employees
- courses
- faculty_courses
- app_users

`employees.id` is the permanent internal primary key.
`employees.employee_id` is the editable, unique employee identifier.

Faculty-course assignments and application accounts reference the
internal primary key. Changing the displayed employee ID therefore
preserves these relationships.

Photographs are stored as files. MySQL stores their generated filenames,
not image BLOBs.

## Local setup

### 1. Prerequisites

Install:

- Java 21
- MySQL
- Node.js and npm compatible with the project's Vite version
- Git

The Maven wrapper is included in the backend.

### 2. Create the database

Log in to MySQL as a database administrator:

```bash
mysql -u root -p
```

Create the database:

```sql
CREATE DATABASE academic_erp
    CHARACTER SET utf8mb4
    COLLATE utf8mb4_unicode_ci;
```

Run the scripts in this order, replacing `/absolute/path` with your
repository location:

```sql
SOURCE /absolute/path/acad-erp-faculty/database/create_tables.sql;
SOURCE /absolute/path/acad-erp-faculty/database/alter_tables.sql;
SOURCE /absolute/path/acad-erp-faculty/database/insert_data.sql;
```

Run these scripts once on a fresh database.

Create an application database user with your own password:

```sql
CREATE USER 'academic_app'@'localhost'
IDENTIFIED BY 'replace-with-your-own-password';

GRANT SELECT, INSERT, UPDATE, DELETE
ON academic_erp.*
TO 'academic_app'@'localhost';
```

The backend uses Hibernate schema validation. It does not create tables.

### 3. Configure Google sign-in

Create a Google OAuth client for a web application.

Register this authorised redirect URI:

```text
http://localhost:8080/login/oauth2/code/google
```

If the Google application is in Testing mode, add the accounts used for
the demonstration as test users.

The seed data contains placeholder login emails. Replace them locally
with two different Google accounts:

```sql
USE academic_erp;

UPDATE app_users
SET login_email = 'your-admin-account@gmail.com'
WHERE login_email = 'admin@example.invalid';

UPDATE app_users
SET login_email = 'your-faculty-account@gmail.com'
WHERE login_email = 'faculty@example.invalid';
```

The seeded faculty account is linked to employee internal ID 1.

Only provisioned application accounts can sign in. Google identity
verification does not automatically create application users.

On first successful login, the application links the account to its
Google subject identifier.

### 4. Configure backend environment variables

Set these environment variables in the IntelliJ run configuration or
the shell used to launch the backend:

```text
DB_USERNAME
DB_PASSWORD
GOOGLE_CLIENT_ID
GOOGLE_CLIENT_SECRET
```

Use your own database credentials and Google OAuth client credentials.
Do not commit their values.

A `.env` file is not automatically loaded by this setup.

### 5. Start the backend

From the backend directory:

```bash
cd backend
./mvnw spring-boot:run
```

Alternatively, run `BackendApplication` in IntelliJ with the environment
variables configured.

Backend URL:

```text
http://localhost:8080
```

### 6. Start the frontend

In another terminal, from the frontend directory:

```bash
cd frontend
npm ci
npm run dev
```

Open:

```text
http://localhost:5173/
```

Keep both the frontend and backend running.

Vite proxies `/api` requests to the backend. Google sign-in starts on
port 8080 and redirects to port 5173 after authentication.

Use `localhost` consistently rather than mixing it with `127.0.0.1`.

## Photograph storage

The configured storage directory is:

```text
uploads/faculty
```

This path is relative to the backend process's working directory.
Starting the application from `backend` stores files under:

```text
backend/uploads/faculty
```

Uploaded files are ignored by Git.

Photographs are accessed through authenticated endpoints. They are not
served as a public static directory.

When replacing a photograph, the old file is removed after the database
transaction commits. If the transaction rolls back, the newly stored
file is cleaned up.

## API endpoints

### Authentication

| Method | Endpoint | Purpose |
|---|---|---|
| GET | /oauth2/authorization/google | Start Google sign-in |
| GET | /api/auth/me | Read the authenticated user and role |
| GET | /api/auth/csrf | Obtain a CSRF token |
| POST | /api/auth/logout | End the application session |

### Admin

| Method | Endpoint | Purpose |
|---|---|---|
| GET | /api/admin/faculty | List faculty |
| GET | /api/admin/faculty/{id} | Read one faculty member |
| PUT | /api/admin/faculty/{id} | Update faculty details and courses |
| GET | /api/admin/departments | Load department options |
| GET | /api/admin/courses | Load course options |
| PUT | /api/admin/faculty/{id}/photo | Upload a photograph |
| GET | /api/admin/faculty/{id}/photo | Retrieve a photograph |

### Faculty

| Method | Endpoint | Purpose |
|---|---|---|
| GET | /api/faculty/me | Read own profile |
| GET | /api/faculty/me/courses | Read own assigned courses |
| GET | /api/faculty/me/photo | Retrieve own photograph |

The `{id}` path parameter is the internal numeric employee ID.

Photograph uploads use multipart form data with a field named `file`.
State-changing requests require a valid CSRF token.

## Validation and errors

Validation includes:

- Required fields and field-length limits.
- Email format.
- Unique employee IDs and email addresses.
- Existing department and course references.
- Duplicate course assignments.
- Photograph size and image format.

Relevant HTTP statuses include:

- 400: Invalid input
- 401: Not authenticated
- 403: Access denied
- 404: Record or photograph not found
- 409: Duplicate employee ID or email
- 413: Upload exceeds multipart limits

Faculty details and photograph uploads use separate requests. If the
details save succeeds but the photograph upload fails, the frontend
reports that partial result.

## Build commands

Frontend:

```bash
cd frontend
npm run build
```

Backend, without running tests:

```bash
cd backend
./mvnw -DskipTests package
```

Both build commands have completed successfully during development.

Automated tests are not included. Verification has been performed
manually.

## Manual verification completed

- Google sign-in with ADMIN and FACULTY accounts.
- Google account chooser.
- Faculty list, department options, and course options.
- Faculty own-profile and assigned-course retrieval.
- Faculty denied access to an admin endpoint.
- Missing faculty record returns 404.
- Required-field validation returns 400.
- Duplicate employee ID returns 409.
- React saves faculty changes that persist after refresh.
- Photograph upload and authenticated retrieval for both roles.
- Employee ID changes preserve linked profile, photograph, and courses.

## Development configuration

The current OAuth success redirect and Vite proxy are configured for
local development.

A production build does not include Vite's development proxy. Deployment
requires appropriate routing, environment configuration, and OAuth
redirect URLs.