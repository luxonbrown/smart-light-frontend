
CREATE TABLE IF NOT EXISTS users (
  user_id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(50) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  role ENUM('admin', 'company_admin') DEFAULT 'admin',
  full_name VARCHAR(100) DEFAULT '',
  email VARCHAR(100) DEFAULT '',
  ip_address VARCHAR(45) DEFAULT '',
  is_blocked TINYINT(1) DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  last_login TIMESTAMP NULL
);

CREATE TABLE IF NOT EXISTS houses (
  house_id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  house_name VARCHAR(100) NOT NULL,
  address TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS rooms (
  room_id INT AUTO_INCREMENT PRIMARY KEY,
  house_id INT DEFAULT NULL,
  user_id INT NOT NULL,
  room_name VARCHAR(100) NOT NULL,
  room_type ENUM('Living Room', 'Bedroom', 'Kitchen', 'Dining Room', 'Corridor', 'Bathroom', 'Guest Room', 'Office', 'Garage', 'Garden') DEFAULT 'Living Room',
  number_of_bulbs INT DEFAULT 1,
  status ENUM('ON', 'OFF') DEFAULT 'OFF',
  brightness INT DEFAULT 100,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (house_id) REFERENCES houses(house_id) ON DELETE SET NULL,
  FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS feedback (
  feedback_id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT DEFAULT NULL,
  fullname VARCHAR(100) NOT NULL,
  email VARCHAR(100) NOT NULL,
  subject VARCHAR(200) NOT NULL,
  message TEXT NOT NULL,
  status ENUM('pending', 'reviewed', 'responded') DEFAULT 'pending',
  admin_reply TEXT,
  replied_at TIMESTAMP NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS activity_logs (
  log_id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT DEFAULT NULL,
  username VARCHAR(50) DEFAULT '',
  ip_address VARCHAR(45) DEFAULT '',
  user_agent VARCHAR(255) DEFAULT '',
  action ENUM('LOGIN', 'LOGOUT', 'REGISTER', 'TOGGLE_LIGHT', 'CREATE_ROOM', 'UPDATE_ROOM', 'DELETE_ROOM', 'BLOCK_USER', 'DELETE_USER', 'RESPOND_FEEDBACK', 'UPDATE_SETTINGS') NOT NULL,
  details TEXT,
  timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS company_stats (
  stat_id INT AUTO_INCREMENT PRIMARY KEY,
  total_users INT DEFAULT 0,
  total_houses INT DEFAULT 0,
  total_rooms INT DEFAULT 0,
  active_rooms INT DEFAULT 0,
  total_feedback INT DEFAULT 0,
  pending_feedback INT DEFAULT 0,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

INSERT IGNORE INTO users (username, password, role, full_name, email) VALUES
('admin', '$2a$10$dummyhashfordevelopmentonly1234567890abcdef', 'admin', 'System Admin', 'admin@smartlight.com');
