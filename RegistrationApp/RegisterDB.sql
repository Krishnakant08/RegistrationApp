-- ============================================================
--  RegisterDB — Full Database Setup Script
--  Run this against your SQL Server instance before starting
-- ============================================================

IF NOT EXISTS (SELECT name FROM sys.databases WHERE name = 'RegisterDB')
BEGIN
    CREATE DATABASE RegisterDB;
END
GO

USE RegisterDB;
GO

-- ────────────────────────────────────────────────────────────
--  Users Table
-- ────────────────────────────────────────────────────────────
IF NOT EXISTS (SELECT * FROM sysobjects WHERE name='Users' AND xtype='U')
BEGIN
    CREATE TABLE Users (
        Id            INT IDENTITY(1,1)  PRIMARY KEY,
        FirstName     NVARCHAR(100)      NOT NULL,
        LastName      NVARCHAR(100)      NOT NULL,
        Email         NVARCHAR(255)      NOT NULL UNIQUE,
        PasswordHash  NVARCHAR(500)      NOT NULL,
        PhoneNumber   NVARCHAR(20)       NULL,
        DateOfBirth   DATE               NOT NULL,
        Gender        TINYINT            NOT NULL DEFAULT 0,
        CreatedAt     DATETIME2          NOT NULL DEFAULT GETUTCDATE(),
        UpdatedAt     DATETIME2          NOT NULL DEFAULT GETUTCDATE(),
        IsActive      BIT                NOT NULL DEFAULT 1
    );
END
GO

-- ────────────────────────────────────────────────────────────
--  Indexes
-- ────────────────────────────────────────────────────────────
IF NOT EXISTS (SELECT * FROM sys.indexes WHERE name = 'IX_Users_Email')
BEGIN
    CREATE UNIQUE INDEX IX_Users_Email ON Users(Email);
END
GO

PRINT 'RegisterDB setup complete.';
GO
