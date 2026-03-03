-- ═══════════════════════════════════════════════════
--  ServiceMe Premium — MySQL Database Schema v2.0
--  Run this file in phpMyAdmin or MySQL CLI:
--    source /path/to/schema.sql
-- ═══════════════════════════════════════════════════

CREATE DATABASE IF NOT EXISTS serviceme_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE serviceme_db;

-- ── USERS ────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS users (
  id             INT PRIMARY KEY AUTO_INCREMENT,
  name           VARCHAR(100)  NOT NULL,
  email          VARCHAR(150)  UNIQUE NOT NULL,
  phone          VARCHAR(20),
  password       VARCHAR(255)  NOT NULL,
  role           ENUM('customer','vendor','admin') DEFAULT 'customer',
  service_type   VARCHAR(100),
  area           VARCHAR(100),
  price_per_hour DECIMAL(10,2) DEFAULT 0,
  rating         DECIMAL(3,1)  DEFAULT 5.0,
  jobs_done      INT           DEFAULT 0,
  verified       BOOLEAN       DEFAULT FALSE,
  avatar_url     VARCHAR(255),
  bio            TEXT,
  created_at     TIMESTAMP     DEFAULT CURRENT_TIMESTAMP,
  updated_at     TIMESTAMP     DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- ── SERVICES CATALOG ─────────────────────────────────
CREATE TABLE IF NOT EXISTS services (
  id          INT PRIMARY KEY AUTO_INCREMENT,
  name        VARCHAR(100) NOT NULL,
  icon        VARCHAR(10),
  description TEXT,
  price_from  DECIMAL(10,2),
  duration    VARCHAR(50),
  category    ENUM('technical','maintenance','outdoor','construction','home') DEFAULT 'home',
  active      BOOLEAN DEFAULT TRUE,
  created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ── BOOKINGS ──────────────────────────────────────────
CREATE TABLE IF NOT EXISTS bookings (
  id             INT PRIMARY KEY AUTO_INCREMENT,
  booking_ref    VARCHAR(20)   UNIQUE,
  user_id        INT           NOT NULL,
  technician_id  INT,
  service_id     INT,
  service_name   VARCHAR(100),
  date           DATE          NOT NULL,
  time           VARCHAR(20),
  address        TEXT          NOT NULL,
  area           VARCHAR(100),
  phone          VARCHAR(20),
  notes          TEXT,
  urgency        ENUM('normal','today','emergency') DEFAULT 'normal',
  status         ENUM('pending','confirmed','in_progress','done','cancelled') DEFAULT 'pending',
  total_amount   DECIMAL(10,2),
  payment_method VARCHAR(50),
  payment_status ENUM('unpaid','paid','refunded')  DEFAULT 'unpaid',
  created_at     TIMESTAMP     DEFAULT CURRENT_TIMESTAMP,
  updated_at     TIMESTAMP     DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id)       REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (technician_id) REFERENCES users(id) ON DELETE SET NULL,
  FOREIGN KEY (service_id)    REFERENCES services(id) ON DELETE SET NULL
);

-- ── REVIEWS ───────────────────────────────────────────
CREATE TABLE IF NOT EXISTS reviews (
  id             INT PRIMARY KEY AUTO_INCREMENT,
  booking_id     INT,
  user_id        INT           NOT NULL,
  technician_id  INT,
  rating         TINYINT       NOT NULL CHECK (rating BETWEEN 1 AND 5),
  comment        TEXT,
  created_at     TIMESTAMP     DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (booking_id)    REFERENCES bookings(id) ON DELETE SET NULL,
  FOREIGN KEY (user_id)       REFERENCES users(id)    ON DELETE CASCADE,
  FOREIGN KEY (technician_id) REFERENCES users(id)    ON DELETE SET NULL
);

-- ── NOTIFICATIONS ─────────────────────────────────────
CREATE TABLE IF NOT EXISTS notifications (
  id         INT PRIMARY KEY AUTO_INCREMENT,
  user_id    INT           NOT NULL,
  title      VARCHAR(150),
  message    TEXT,
  type       VARCHAR(50)   DEFAULT 'info',
  is_read    BOOLEAN       DEFAULT FALSE,
  created_at TIMESTAMP     DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- ═══════════════════════════════════════════════════
--  SEED DATA
-- ═══════════════════════════════════════════════════

-- Services
INSERT INTO services (name, icon, description, price_from, duration, category) VALUES
('Electrical',    '⚡', 'Wiring, circuit breakers, safety inspections & smart installations', 500,  '1–3 hrs',  'technical'),
('Plumbing',      '🔧', 'Pipe repairs, drain cleaning, water heaters & fixture replacements', 400,  '1–2 hrs',  'maintenance'),
('Gardening',     '🌿', 'Lawn care, landscaping, tree trimming & seasonal planting',          350,  '2–4 hrs',  'outdoor'),
('Civil Work',    '🔨', 'Painting, tiling, masonry, false ceiling & waterproofing',           600,  'varies',   'construction'),
('AC Service',    '❄️', 'Installation, gas refill, deep cleaning & emergency repair',         700,  '1–2 hrs',  'technical'),
('Electronics',   '🖥️', 'Smart TV, home theater, CCTV setup & appliance diagnostics',        450,  '1–3 hrs',  'technical'),
('Mechanical',    '⚙️', 'Generator servicing, water pump & industrial equipment repair',      550,  '2–4 hrs',  'technical'),
('Deep Cleaning', '🧹', 'Full home sanitization, sofa cleaning & post-construction cleanup',  800,  '3–6 hrs',  'home'),
('Pool Service',  '🏊', 'Pool cleaning, chemical balancing, pump & filter maintenance',       1200, '2–3 hrs',  'outdoor'),
('Security',      '🔒', 'CCTV, alarm systems, smart locks & door phone installation',         900,  '2–4 hrs',  'technical'),
('Interior',      '🎨', 'Wallpaper, decorative painting, furniture assembly & décor',         1500, 'varies',   'home'),
('Bathroom Fix',  '🚿', 'Shower, toilet, tiles, exhaust fan & complete bathroom renovation',  500,  '1–3 hrs',  'maintenance');

-- Admin user (password: admin123)
INSERT INTO users (name, email, password, role, verified) VALUES
('Admin User', 'admin@serviceme.com',
 '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lh',
 'admin', TRUE);

-- Sample providers
INSERT INTO users (name, email, password, role, service_type, area, price_per_hour, rating, jobs_done, verified) VALUES
('Karim Ahmed',   'karim@serviceme.com',  '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lh', 'vendor', 'Electrical', 'Dhaka',      600, 4.9, 312, TRUE),
('Rahim Mia',     'rahim@serviceme.com',  '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lh', 'vendor', 'Plumbing',   'Mirpur',     500, 4.7, 245, TRUE),
('Sumon Das',     'sumon@serviceme.com',  '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lh', 'vendor', 'AC Service', 'Gulshan',    800, 4.8, 198, TRUE),
('Ratan Islam',   'ratan@serviceme.com',  '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lh', 'vendor', 'Civil Work', 'Dhanmondi',  700, 4.6, 167, TRUE),
('Nasir Uddin',   'nasir@serviceme.com',  '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lh', 'vendor', 'Gardening',  'Uttara',     400, 4.5, 134, TRUE),
('Faruk Hossain', 'faruk@serviceme.com',  '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lh', 'vendor', 'Electronics','Dhaka',      550, 4.8, 221, TRUE);

-- Sample customer
INSERT INTO users (name, email, password, role) VALUES
('Nadia Rahman', 'nadia@example.com',
 '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lh',
 'customer');

SELECT '✅ ServiceMe Premium database setup complete!' AS status;
SELECT CONCAT('  → ', COUNT(*), ' services loaded') AS info FROM services;
SELECT CONCAT('  → ', COUNT(*), ' users seeded')    AS info FROM users;
