-- ═══════════════════════════════════════════════════════════════
--  HeartShelf — Database Schema (reference only)
--  Spring Boot auto-creates tables via Hibernate DDL.
--  Use this for manual inspection or setting up without Hibernate.
-- ═══════════════════════════════════════════════════════════════

CREATE DATABASE IF NOT EXISTS heartshelf_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE heartshelf_db;

-- ── Users ──────────────────────────────────────────────────────

CREATE TABLE IF NOT EXISTS users (
  id          BIGINT AUTO_INCREMENT PRIMARY KEY,
  name        VARCHAR(100)  NOT NULL,
  email       VARCHAR(150)  NOT NULL UNIQUE,
  password    VARCHAR(255)  NOT NULL,
  bio         VARCHAR(500),
  avatar_url  VARCHAR(500),
  role        VARCHAR(20)   NOT NULL DEFAULT 'USER',
  enabled     TINYINT(1)    NOT NULL DEFAULT 1,
  created_at  DATETIME(6)   NOT NULL,
  updated_at  DATETIME(6),
  INDEX idx_user_email (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ── Books ──────────────────────────────────────────────────────

CREATE TABLE IF NOT EXISTS books (
  id                BIGINT AUTO_INCREMENT PRIMARY KEY,
  title             VARCHAR(300)  NOT NULL,
  author            VARCHAR(200)  NOT NULL,
  description       TEXT          NOT NULL,
  cover_url         VARCHAR(1000),
  cover_color       VARCHAR(10)   DEFAULT '#C2185B',
  trope             VARCHAR(30)   NOT NULL,
  mood              VARCHAR(20)   NOT NULL,
  rating            DECIMAL(3,1)  DEFAULT 0.0,
  review_count      INT           DEFAULT 0,
  publication_year  INT,
  publisher         VARCHAR(100),
  isbn              VARCHAR(20),
  page_count        INT,
  created_at        DATETIME(6)   NOT NULL,
  updated_at        DATETIME(6),
  INDEX idx_book_trope (trope),
  INDEX idx_book_mood  (mood),
  INDEX idx_book_title (title)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ── Shelf Entries ──────────────────────────────────────────────

CREATE TABLE IF NOT EXISTS shelf_entries (
  id           BIGINT AUTO_INCREMENT PRIMARY KEY,
  user_id      BIGINT      NOT NULL,
  book_id      BIGINT      NOT NULL,
  category     VARCHAR(30) NOT NULL,
  user_rating  INT,
  user_notes   TEXT,
  added_at     DATETIME(6) NOT NULL,
  updated_at   DATETIME(6),
  CONSTRAINT uk_user_book UNIQUE (user_id, book_id),
  CONSTRAINT fk_shelf_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  CONSTRAINT fk_shelf_book FOREIGN KEY (book_id) REFERENCES books(id) ON DELETE CASCADE,
  INDEX idx_shelf_user     (user_id),
  INDEX idx_shelf_category (category)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
