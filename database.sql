-- Create the database
CREATE DATABASE IF NOT EXISTS project;
USE project;

-- Create the Student table
CREATE TABLE IF NOT EXISTS Student (
    StudentID INT AUTO_INCREMENT PRIMARY KEY,
    Name VARCHAR(100) NOT NULL,
    Username VARCHAR(50) NOT NULL UNIQUE,
    Email VARCHAR(100) NOT NULL UNIQUE,
    Phone VARCHAR(20) NOT NULL,
    Password VARCHAR(255) NOT NULL,
    Role VARCHAR(50) DEFAULT 'Student',
    CreatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create the Task table
CREATE TABLE IF NOT EXISTS Task (
    TaskID INT AUTO_INCREMENT PRIMARY KEY,
    Description TEXT NOT NULL,
    Status VARCHAR(50) NOT NULL,
    ManagerID INT,
    TeamMemberID INT,
    CreatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (ManagerID) REFERENCES Student(StudentID) ON DELETE SET NULL,
    FOREIGN KEY (TeamMemberID) REFERENCES Student(StudentID) ON DELETE SET NULL
);

-- Note: In a production environment, always hash passwords.
