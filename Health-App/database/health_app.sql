-- ================================================
--  Health Assistant App — Database Schema
--  Based on ERD: PATIENT, DOCTOR, CLINIC, SPECIALTY,
--  ADMIN, DOCTOR_REVIEW, TEST_RESULT_REFERENCE
-- ================================================

CREATE DATABASE IF NOT EXISTS healthapp;
USE healthapp;

-- ------------------------------------------------
-- SPECIALTY
-- ------------------------------------------------
CREATE TABLE IF NOT EXISTS specialty (
    specialty_id INT AUTO_INCREMENT PRIMARY KEY,
    name         VARCHAR(100) NOT NULL,
    description  TEXT
);

-- ------------------------------------------------
-- CLINIC
-- ------------------------------------------------
CREATE TABLE IF NOT EXISTS clinic (
    clinic_id INT AUTO_INCREMENT PRIMARY KEY,
    name      VARCHAR(150) NOT NULL,
    phone     VARCHAR(20),
    address   TEXT
);

-- ------------------------------------------------
-- ADMIN
-- ------------------------------------------------
CREATE TABLE IF NOT EXISTS admin (
    admin_id  INT AUTO_INCREMENT PRIMARY KEY,
    name      VARCHAR(100) NOT NULL,
    email     VARCHAR(150) NOT NULL UNIQUE,
    password  VARCHAR(255) NOT NULL   -- stored as bcrypt hash
);

-- ------------------------------------------------
-- PATIENT
-- ------------------------------------------------
CREATE TABLE IF NOT EXISTS patient (
    patient_id INT AUTO_INCREMENT PRIMARY KEY,
    name       VARCHAR(100) NOT NULL,
    email      VARCHAR(150) NOT NULL UNIQUE,
    password   VARCHAR(255) NOT NULL,   -- bcrypt hash
    age        INT,
    gender     ENUM('Male', 'Female') NOT NULL,
    status     ENUM('Active', 'Inactive') DEFAULT 'Active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ------------------------------------------------
-- DOCTOR
-- ------------------------------------------------
CREATE TABLE IF NOT EXISTS doctor (
    doctor_id          INT AUTO_INCREMENT PRIMARY KEY,
    name               VARCHAR(100) NOT NULL,
    email              VARCHAR(150) NOT NULL UNIQUE,
    phone              VARCHAR(20),
    password           VARCHAR(255) NOT NULL,   -- bcrypt hash
    specialty_id       INT,
    clinic_id          INT,
    consultation_price DECIMAL(10, 2),
    status             ENUM('Pending', 'Approved', 'Rejected') DEFAULT 'Pending',
    approved_by_admin  INT DEFAULT NULL,
    created_at         TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (specialty_id)      REFERENCES specialty(specialty_id),
    FOREIGN KEY (clinic_id)         REFERENCES clinic(clinic_id),
    FOREIGN KEY (approved_by_admin) REFERENCES admin(admin_id)
);

-- ------------------------------------------------
-- DOCTOR REVIEW
-- ------------------------------------------------
CREATE TABLE IF NOT EXISTS doctor_review (
    review_id  INT AUTO_INCREMENT PRIMARY KEY,
    patient_id INT NOT NULL,
    doctor_id  INT NOT NULL,
    rating     TINYINT NOT NULL CHECK (rating BETWEEN 1 AND 5),
    comment    TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (patient_id) REFERENCES patient(patient_id),
    FOREIGN KEY (doctor_id)  REFERENCES doctor(doctor_id)
);

-- ------------------------------------------------
-- TEST RESULT REFERENCE
-- (Normal min/max ranges for each lab test)
-- ------------------------------------------------
CREATE TABLE IF NOT EXISTS test_result_reference (
    test_id    INT AUTO_INCREMENT PRIMARY KEY,
    test_name  VARCHAR(100) NOT NULL,
    normal_min DECIMAL(10, 3) NOT NULL,
    normal_max DECIMAL(10, 3) NOT NULL,
    unit       VARCHAR(30),
    specialty_id INT,   -- which specialty to recommend if abnormal

    FOREIGN KEY (specialty_id) REFERENCES specialty(specialty_id)
);



-- ================================================
-- SEED DATA
-- ================================================

-- Specialties
INSERT INTO specialty (name, description) VALUES
('Cardiologist',     'Heart and blood vessel conditions'),
('Endocrinologist',  'Hormonal and metabolic disorders including diabetes'),
('Hematologist',     'Blood disorders and diseases'),
('Nephrologist',     'Kidney diseases and disorders'),
('Hepatologist',     'Liver diseases and disorders'),
('Pulmonologist',    'Lung and respiratory conditions'),
('Neurologist',      'Brain and nervous system conditions'),
('General Physician','General health and common conditions');

-- Common lab tests with normal ranges and recommended specialty
INSERT INTO test_result_reference (test_name, normal_min, normal_max, unit, specialty_id) VALUES
('Hemoglobin',          12.0,  17.5,  'g/dL',     3),   -- Hematologist
('White Blood Cells',   4.0,   11.0,  '10^3/uL',  3),   -- Hematologist
('Platelets',           150.0, 400.0, '10^3/uL',  3),   -- Hematologist
('Blood Glucose',       70.0,  100.0, 'mg/dL',    2),   -- Endocrinologist
('HbA1c',              4.0,   5.7,   '%',         2),   -- Endocrinologist
('Total Cholesterol',   0.0,   200.0, 'mg/dL',    1),   -- Cardiologist
('LDL Cholesterol',     0.0,   100.0, 'mg/dL',    1),   -- Cardiologist
('HDL Cholesterol',     40.0,  60.0,  'mg/dL',    1),   -- Cardiologist
('Triglycerides',       0.0,   150.0, 'mg/dL',    1),   -- Cardiologist
('Creatinine',          0.6,   1.2,   'mg/dL',    4),   -- Nephrologist
('Blood Urea Nitrogen', 7.0,   20.0,  'mg/dL',    4),   -- Nephrologist
('ALT',                 7.0,   56.0,  'U/L',      5),   -- Hepatologist
('AST',                 10.0,  40.0,  'U/L',      5),   -- Hepatologist
('TSH',                 0.4,   4.0,   'mIU/L',    2),   -- Endocrinologist
('Sodium',              136.0, 145.0, 'mEq/L',    8),   -- General
('Potassium',           3.5,   5.0,   'mEq/L',    8);   -- General

-- Default admin account (password: Admin@1234)
INSERT INTO admin (name, email, password) VALUES
('Admin', 'admin@healthapp.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uXDt5Kv2i');
