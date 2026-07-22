-- Run this in phpMyAdmin / MySQL to set up the database

CREATE DATABASE IF NOT EXISTS news_db;
USE news_db;

CREATE TABLE IF NOT EXISTS news (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  content TEXT NOT NULL,
  author VARCHAR(100) DEFAULT 'Admin',
  category VARCHAR(100) DEFAULT 'General',
  image_url VARCHAR(500) DEFAULT '',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Sample data
INSERT INTO news (title, content, author, category, image_url) VALUES
('Welcome to Simple News', 'This is your first news article. Edit or delete it from the admin page and start adding your own stories.', 'Admin', 'General', 'https://picsum.photos/600/300?random=1'),
('MERN vs PHP: A Quick Look', 'Choosing the right stack depends on your project needs. PHP with MySQL is fast to set up and easy to deploy on almost any shared hosting.', 'Admin', 'Tech', 'https://picsum.photos/600/300?random=2');
