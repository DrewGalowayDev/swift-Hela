CREATE DATABASE IF NOT EXISTS swifthela_db;
USE swifthela_db;

CREATE TABLE IF NOT EXISTS applicants (
  id           INT AUTO_INCREMENT PRIMARY KEY,
  uuid         VARCHAR(36) NOT NULL UNIQUE,
  full_name    VARCHAR(120) NOT NULL,
  phone_number VARCHAR(15) NOT NULL,
  id_number    VARCHAR(10) NOT NULL,
  loan_type    ENUM('Business Loan','Personal Loan','Education Loan','Medical Loan','Emergency Loan') NOT NULL,
  ip_address   VARCHAR(45),
  user_agent   TEXT,
  created_at   TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS loan_applications (
  id              INT AUTO_INCREMENT PRIMARY KEY,
  uuid            VARCHAR(36) NOT NULL UNIQUE,
  applicant_uuid  VARCHAR(36) NOT NULL,
  loan_amount     DECIMAL(10,2) NOT NULL,
  processing_fee  DECIMAL(10,2) NOT NULL,
  total_repayment DECIMAL(10,2) NOT NULL,
  loan_type       VARCHAR(50) NOT NULL,
  status          ENUM('pending','payment_initiated','disbursed','rejected') DEFAULT 'pending',
  created_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (applicant_uuid) REFERENCES applicants(uuid)
);

CREATE TABLE IF NOT EXISTS payment_attempts (
  id                INT AUTO_INCREMENT PRIMARY KEY,
  application_uuid  VARCHAR(36) NOT NULL,
  phone_number      VARCHAR(15) NOT NULL,
  amount            DECIMAL(10,2) NOT NULL,
  mpesa_request_id  VARCHAR(100),
  status            ENUM('initiated','success','failed','timeout') DEFAULT 'initiated',
  created_at        TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
