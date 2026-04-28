# RegistrationApp — Enterprise User Registration

Full-stack application: **ASP.NET Core 9 Web API** + **React 18 (Vite + TypeScript)**

---

## Architecture

```
RegistrationApp/
├── RegistrationApp.Domain     # Entities, interfaces, shared DTOs
├── RegistrationApp.DAL        # EF Core 9, DbContext, UserRepository
├── RegistrationApp.BAL        # UserService, FluentValidation, AutoMapper, BCrypt
└── RegistrationApp.Server     # ASP.NET Core 9 Web API, Swagger, Middleware

registration-client/           # Vite + React + TypeScript frontend
```

---

## Prerequisites

| Tool             | Version  |
|------------------|----------|
| .NET SDK         | 9.0+     |
| SQL Server       | 2019+    |
| Node.js          | 20+      |
| npm              | 10+      |

---

## 1. Database Setup

Run the SQL script against your SQL Server instance:

```bash
sqlcmd -S . -i RegistrationApp/RegisterDB.sql
```

Or open in SSMS and execute `RegistrationApp/RegisterDB.sql`.

---

## 2. EF Core Scaffold (optional — DB-first workflow)

If you want to regenerate the model from an existing DB:

```bash
cd RegistrationApp
dotnet ef dbcontext scaffold \
  "Server=.;Database=RegisterDB;Trusted_Connection=True;TrustServerCertificate=True;" \
  Microsoft.EntityFrameworkCore.SqlServer \
  -o Models --force \
  --project RegistrationApp.DAL \
  --startup-project RegistrationApp.Server
```

---

## 3. Backend Setup

```bash
cd RegistrationApp

# Restore packages
dotnet restore

# Apply EF migrations (code-first, creates DB if not exists)
dotnet ef database update \
  --project RegistrationApp.DAL \
  --startup-project RegistrationApp.Server

# Run the API (HTTPS on :7001, HTTP on :5001)
dotnet run --project RegistrationApp.Server
```

Swagger UI: **https://localhost:7001/swagger**

---

## 4. Frontend Setup

```bash
cd registration-client
npm install
npm run dev
```

App: **http://localhost:5173**

---

## 5. API Endpoints

| Method | Path                       | Description        |
|--------|----------------------------|--------------------|
| POST   | `/api/users/register`      | Register new user  |
| GET    | `/api/users/{id}`          | Get user by ID     |

### POST /api/users/register

**Request body:**
```json
{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@example.com",
  "password": "SecureP@ss1",
  "confirmPassword": "SecureP@ss1",
  "phoneNumber": "+919876543210",
  "dateOfBirth": "1990-06-15",
  "gender": "Male"
}
```

**Success response (201):**
```json
{
  "status": true,
  "message": "Registration successful. Welcome!",
  "data": {
    "id": 1,
    "firstName": "John",
    "lastName": "Doe",
    "fullName": "John Doe",
    "email": "john@example.com",
    "phoneNumber": "+919876543210",
    "dateOfBirth": "1990-06-15",
    "gender": "Male",
    "createdAt": "2024-01-01T00:00:00Z",
    "isActive": true
  }
}
```

---

## 6. Validation Rules

### Backend (FluentValidation)
- `FirstName` / `LastName`: required, max 100 chars
- `Email`: required, valid format, max 255 chars
- `Password`: min 8 chars, ≥1 uppercase, ≥1 digit, ≥1 special char
- `ConfirmPassword`: must match Password
- `PhoneNumber`: optional, international E.164 format
- `DateOfBirth`: required, must be ≥18 years old
- `Gender`: must be Male / Female / Other

### Frontend (Yup + react-hook-form)
- Mirrors all backend rules exactly
- Validates on blur, re-validates on change after first error
- Real-time password strength indicator (5-segment bar)

---

## 7. Connection String

Edit `RegistrationApp.Server/appsettings.json`:

```json
{
  "ConnectionStrings": {
    "DefaultConnection": "Server=YOUR_SERVER;Database=RegisterDB;Trusted_Connection=True;TrustServerCertificate=True;"
  }
}
```

---

## 8. NuGet Packages

| Package                                        | Layer  |
|------------------------------------------------|--------|
| Microsoft.EntityFrameworkCore.SqlServer 9.0    | DAL    |
| Microsoft.EntityFrameworkCore.Tools 9.0        | DAL    |
| AutoMapper.Extensions.Microsoft.DependencyInjection 12 | BAL |
| BCrypt.Net-Next 4.0.3                          | BAL    |
| FluentValidation.AspNetCore 11.3               | BAL/Server |
| Swashbuckle.AspNetCore 6.9                     | Server |

---

## 9. npm Packages

| Package              | Purpose                  |
|----------------------|--------------------------|
| axios                | HTTP client              |
| react-hook-form      | Form state management    |
| @hookform/resolvers  | Yup adapter              |
| yup                  | Schema validation        |
| react-router-dom     | Client-side routing      |
| react-icons          | Icon library             |

---

## 10. CORS

Configured for `http://localhost:5173` in development. Update `appsettings.json → AllowedOrigins` for production.
