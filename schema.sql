-- Next.js Starter Kit — MySQL Schema
-- Run this to set up your database tables

CREATE DATABASE IF NOT EXISTS nextjs_starter CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE nextjs_starter;

CREATE TABLE IF NOT EXISTS users (
  id            VARCHAR(36)  NOT NULL DEFAULT (UUID()),
  name          VARCHAR(255) NOT NULL,
  email         VARCHAR(255) NOT NULL UNIQUE,
  password_hash VARCHAR(255),
  role          ENUM('admin', 'user') NOT NULL DEFAULT 'user',
  avatar        VARCHAR(512),
  created_at    DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at    DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  INDEX idx_email (email)
) ENGINE=InnoDB;

-- Example seed data (password: "password123")
INSERT IGNORE INTO users (id, name, email, password_hash, role)
VALUES (
  'f47ac10b-58cc-4372-a567-0e02b2c3d479',
  'Admin User',
  'admin@example.com',
  '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQyCBqHOkFiuNkq3bqBXH2i3.',
  'admin'
);
