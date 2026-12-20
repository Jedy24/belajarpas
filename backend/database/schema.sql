CREATE DATABASE IF NOT EXISTS belajarpas CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE belajarpas;
CREATE TABLE IF NOT EXISTS learning_styles (id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY, style_code VARCHAR(20) NOT NULL UNIQUE, style_name VARCHAR(50) NOT NULL, description TEXT NOT NULL, tips JSON NOT NULL);
CREATE TABLE IF NOT EXISTS quiz_questions (id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY, question_text VARCHAR(500) NOT NULL, question_number TINYINT UNSIGNED NOT NULL UNIQUE);
CREATE TABLE IF NOT EXISTS quiz_options (id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY, question_id INT UNSIGNED NOT NULL, option_text VARCHAR(300) NOT NULL, learning_style VARCHAR(20) NOT NULL, CONSTRAINT fk_option_question FOREIGN KEY (question_id) REFERENCES quiz_questions(id) ON DELETE CASCADE, CONSTRAINT fk_option_style FOREIGN KEY (learning_style) REFERENCES learning_styles(style_code), CONSTRAINT uq_question_style UNIQUE (question_id, learning_style));
