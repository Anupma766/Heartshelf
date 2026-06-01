# 💕 HeartShelf

> A romance book discovery platform organized by **tropes** and **moods** — not genres.

[![Java](https://img.shields.io/badge/Java-17-orange?logo=java)](https://openjdk.org/)
[![Spring Boot](https://img.shields.io/badge/Spring%20Boot-3.2-green?logo=springboot)](https://spring.io/projects/spring-boot)
[![React](https://img.shields.io/badge/React-18-blue?logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)](https://www.typescriptlang.org/)
[![MySQL](https://img.shields.io/badge/MySQL-8-blue?logo=mysql)](https://www.mysql.com/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-38bdf8?logo=tailwindcss)](https://tailwindcss.com/)

---

## 📖 Overview

HeartShelf lets readers discover books based on the *feeling* they want rather than traditional genre labels. Browse by tropes like **Enemies to Lovers** or **Slow Burn**, filter by moods like **Cozy** or **Angsty**, and build a personalised bookshelf with reading statistics.

---

## 🏗️ Architecture

```
heartshelf/
├── backend/          Java 17 + Spring Boot 3.2 REST API
│   └── src/main/java/com/heartshelf/
│       ├── config/       Security, CORS, DataSeeder
│       ├── controller/   Auth, Books, Shelf, Users
│       ├── dto/          Request/Response DTOs
│       ├── entity/       JPA entities
│       ├── enums/        Trope, Mood, ShelfCategory, Role
│       ├── exception/    Global handler + custom exceptions
│       ├── repository/   Spring Data JPA repositories
│       ├── security/     JWT filter + UserDetailsService
│       └── service/      Business logic (interface + impl)
│
├── frontend/         React 18 + TypeScript + Vite + Tailwind
│   └── src/
│       ├── api/          Axios API clients
│       ├── components/   UI, Book, Shelf, Layout components
│       ├── constants/    Tropes, moods, categories
│       ├── context/      AuthContext, ToastContext
│       ├── hooks/        useBooks, useShelf, useReadingStats
│       ├── pages/        All page components
│       ├── router/       React Router configuration
│       ├── types/        TypeScript interfaces
│       └── utils/        Helpers and formatters
│
└── docker-compose.yml   Local MySQL + phpMyAdmin
```

---

## 🗄️ Database Schema

```sql
-- Users
users (id, name, email, password, bio, avatar_url, role, enabled, created_at, updated_at)

-- Books
books (id, title, author, description, cover_url, cover_color, trope, mood,
       rating, review_count, publication_year, publisher, isbn, page_count,
       created_at, updated_at)

-- Shelf Entries (join table)
shelf_entries (id, user_id FK, book_id FK, category, user_rating, user_notes,
               added_at, updated_at)
-- Unique constraint: (user_id, book_id)
```

**Tropes:** `ENEMIES_TO_LOVERS | ARRANGED_MARRIAGE | FAKE_DATING | FRIENDS_TO_LOVERS | SLOW_BURN | GRUMPY_SUNSHINE | SECOND_CHANCE`

**Moods:** `EMOTIONAL | COZY | FUNNY | HEARTWARMING | ANGSTY`

**ShelfCategory:** `WANT_TO_READ | CURRENTLY_READING | FINISHED | FAVORITES`

---

## 🚀 Quick Start

### Prerequisites
- Java 17+
- Maven 3.8+
- Node.js 18+
- MySQL 8+ (or Docker)

### 1. Start MySQL

```bash
# Option A — Docker (recommended)
docker compose up -d

# Option B — local MySQL
mysql -u root -p -e "CREATE DATABASE heartshelf_db;"
```

### 2. Backend

```bash
cd backend

# Copy and configure environment
cp .env.example .env
# Edit .env: set DB_USERNAME, DB_PASSWORD, JWT_SECRET

# Run (loads environment from .env via IDE, or set vars manually)
DB_URL="jdbc:mysql://localhost:3306/heartshelf_db?createDatabaseIfNotExist=true&useSSL=false&serverTimezone=UTC&allowPublicKeyRetrieval=true" \
DB_USERNAME=root \
DB_PASSWORD=password \
JWT_SECRET=HeartShelfSuperSecretKeyThatIsAtLeast256BitsLong \
mvn spring-boot:run
```

The API starts at **http://localhost:8080**
The database seeds 20 books + a demo user on first startup.

**Demo account:** `demo@heartshelf.com` / `Demo@12345`

### 3. Frontend

```bash
cd frontend

npm install

# Copy env
cp .env.example .env.local

# Start dev server (proxies /api → localhost:8080)
npm run dev
```

App starts at **http://localhost:5173**

---

## 📡 REST API Reference

All responses follow the envelope:
```json
{
  "success": true,
  "message": "optional message",
  "data": { ... },
  "timestamp": "2024-01-01T12:00:00"
}
```

### Auth — `POST /api/auth/*` (public)

| Method | Endpoint | Body | Description |
|--------|----------|------|-------------|
| POST | `/api/auth/register` | `{name, email, password}` | Create account + get tokens |
| POST | `/api/auth/login` | `{email, password}` | Login + get tokens |
| POST | `/api/auth/refresh` | `{refreshToken}` | Exchange refresh token |

**Token response:**
```json
{
  "accessToken": "eyJ...",
  "refreshToken": "eyJ...",
  "tokenType": "Bearer",
  "expiresIn": 86400000,
  "user": { "id": 1, "name": "Alex", "email": "alex@example.com" }
}
```

### Books — `GET /api/books/*` (public)

| Method | Endpoint | Query Params | Description |
|--------|----------|-------------|-------------|
| GET | `/api/books` | `query, trope, mood, page, size, sortBy, sortDir` | Search + filter |
| GET | `/api/books/featured` | — | Top 8 by review count |
| GET | `/api/books/{id}` | — | Full detail + similar books |
| GET | `/api/books/trope/{trope}` | `page, size` | Filter by trope |
| GET | `/api/books/mood/{mood}` | `page, size` | Filter by mood |

**Trope values:** `ENEMIES_TO_LOVERS`, `ARRANGED_MARRIAGE`, `FAKE_DATING`, `FRIENDS_TO_LOVERS`, `SLOW_BURN`, `GRUMPY_SUNSHINE`, `SECOND_CHANCE`

**Mood values:** `EMOTIONAL`, `COZY`, `FUNNY`, `HEARTWARMING`, `ANGSTY`

### Shelf — `*` (requires `Authorization: Bearer <token>`)

| Method | Endpoint | Body | Description |
|--------|----------|------|-------------|
| GET | `/api/shelf` | — | Full shelf (optionally `?category=`) |
| POST | `/api/shelf` | `{bookId, category}` | Add to shelf |
| PATCH | `/api/shelf/{bookId}` | `{category?, userRating?, userNotes?}` | Update entry |
| DELETE | `/api/shelf/{bookId}` | — | Remove from shelf |
| GET | `/api/shelf/stats` | — | Reading statistics |

### Users — `*` (requires auth)

| Method | Endpoint | Body | Description |
|--------|----------|------|-------------|
| GET | `/api/users/me` | — | Current user profile |
| PATCH | `/api/users/me` | `{name?, bio?, currentPassword?, newPassword?}` | Update profile |

---

## 🔐 Authentication Flow

```
Register/Login → JWT access token (24h) + refresh token (7d)
                           ↓
            Every request: Authorization: Bearer <token>
                           ↓
          Token expires → POST /api/auth/refresh → new token pair
                           ↓
          Refresh expires → redirect to /login
```

---

## 🌐 Deployment

### Frontend → Vercel

```bash
cd frontend
npm run build   # outputs dist/

# Vercel CLI
npm i -g vercel
vercel --prod

# Environment variable in Vercel dashboard:
# VITE_API_URL = https://your-backend.railway.app/api
```

### Backend → Railway

1. Push repository to GitHub
2. New Railway project → Deploy from GitHub
3. Add MySQL service (Railway provides one)
4. Set environment variables:
   ```
   DB_URL         = jdbc:mysql://<railway-mysql-host>:3306/railway
   DB_USERNAME    = root
   DB_PASSWORD    = <railway-provided>
   JWT_SECRET     = <strong-64-char-secret>
   CORS_ORIGINS   = https://your-app.vercel.app
   SPRING_PROFILE = prod
   SEED_DATA      = true
   ```
5. Railway auto-detects Maven and builds the JAR

### Backend → Render

1. New Web Service → connect GitHub repo
2. Build command: `cd backend && mvn clean package -DskipTests`
3. Start command: `java -jar backend/target/heartshelf-api-1.0.0.jar`
4. Set the same environment variables as above

### Database → PlanetScale / Aiven / Railway MySQL

Update `DB_URL` with the cloud provider's JDBC connection string.
Set `DDL_AUTO=update` for first deploy, then switch to `validate` after schema is stable.

---

## 🧪 Testing

```bash
# Backend tests (uses H2 in-memory DB)
cd backend
mvn test

# Frontend type-check
cd frontend
npm run type-check

# Frontend lint
npm run lint
```

### Writing tests

**Backend:** Add tests in `src/test/java/com/heartshelf/`. Use `@SpringBootTest` with `@ActiveProfiles("test")` — H2 is auto-configured. Mock services with `@MockBean`.

**Frontend:** Recommended stack — Vitest + React Testing Library.
```bash
npm install -D vitest @testing-library/react @testing-library/user-event
```

---

## 📝 Sample Data

20 curated romance novels are seeded on first startup, including:

- *The Spanish Love Deception* — Elena Armas (Fake Dating · Funny)
- *It Ends with Us* — Colleen Hoover (Second Chance · Emotional)
- *The Hating Game* — Sally Thorne (Enemies to Lovers · Funny)
- *People We Meet on Vacation* — Emily Henry (Friends to Lovers · Emotional)
- *The Flatshare* — Beth O'Leary (Slow Burn · Heartwarming)
- *A Court of Thorns and Roses* — Sarah J. Maas (Enemies to Lovers · Emotional)
- … and 14 more

Demo user: `demo@heartshelf.com` / `Demo@12345`

---

## 🛡️ Security Notes

- Passwords hashed with BCrypt (cost 12)
- JWT signed with HS256, configurable expiry
- CORS restricted to configured origins only
- Stateless sessions (no server-side session storage)
- Input validated with Jakarta Bean Validation
- SQL injection prevented by JPA/Hibernate parameterised queries
- Global exception handler — no stack traces in API responses

---

## 📄 Resume Description

**HeartShelf** | Full-Stack Web Application | Java · Spring Boot · React · MySQL · JWT

> Designed and built a production-quality romance book discovery platform that organises books by tropes and moods rather than traditional genres. Architected a RESTful API with Spring Boot 3, Spring Security (stateless JWT auth with refresh-token rotation), and Spring Data JPA over MySQL. Frontend built with React 18, TypeScript, Tailwind CSS, and React Router — featuring real-time search with debouncing, paginated filtered discovery, personal bookshelf management, and a reading statistics dashboard. Applied clean architecture principles throughout: interface-based services, DTOs, global exception handling, and repository pattern. Deployed with Vercel (frontend) and Railway (backend + database).

---

## 📁 Full File Tree

```
heartshelf/
├── .gitignore
├── docker-compose.yml
├── README.md
│
├── backend/
│   ├── pom.xml
│   ├── .env.example
│   └── src/
│       ├── main/
│       │   ├── java/com/heartshelf/
│       │   │   ├── HeartShelfApplication.java
│       │   │   ├── config/
│       │   │   │   ├── DataSeeder.java
│       │   │   │   └── SecurityConfig.java
│       │   │   ├── controller/
│       │   │   │   ├── AuthController.java
│       │   │   │   ├── BookController.java
│       │   │   │   ├── ShelfController.java
│       │   │   │   └── UserController.java
│       │   │   ├── dto/
│       │   │   │   ├── request/
│       │   │   │   │   ├── AuthRequest.java
│       │   │   │   │   ├── ShelfRequest.java
│       │   │   │   │   └── UpdateProfileRequest.java
│       │   │   │   └── response/
│       │   │   │       ├── ApiResponse.java
│       │   │   │       ├── AuthTokenResponse.java
│       │   │   │       ├── BookDetailResponse.java
│       │   │   │       ├── BookSummaryResponse.java
│       │   │   │       ├── PagedResponse.java
│       │   │   │       ├── ReadingStatsResponse.java
│       │   │   │       ├── ShelfEntryResponse.java
│       │   │   │       └── UserProfileResponse.java
│       │   │   ├── entity/
│       │   │   │   ├── Book.java
│       │   │   │   ├── ShelfEntry.java
│       │   │   │   └── User.java
│       │   │   ├── enums/
│       │   │   │   ├── Mood.java
│       │   │   │   ├── Role.java
│       │   │   │   ├── ShelfCategory.java
│       │   │   │   └── Trope.java
│       │   │   ├── exception/
│       │   │   │   ├── BusinessException.java
│       │   │   │   ├── DuplicateResourceException.java
│       │   │   │   ├── GlobalExceptionHandler.java
│       │   │   │   ├── ResourceNotFoundException.java
│       │   │   │   └── UnauthorizedException.java
│       │   │   ├── repository/
│       │   │   │   ├── BookRepository.java
│       │   │   │   ├── ShelfEntryRepository.java
│       │   │   │   └── UserRepository.java
│       │   │   ├── security/
│       │   │   │   ├── jwt/
│       │   │   │   │   ├── JwtAuthenticationFilter.java
│       │   │   │   │   └── JwtUtils.java
│       │   │   │   └── service/
│       │   │   │       └── UserDetailsServiceImpl.java
│       │   │   └── service/
│       │   │       ├── AuthService.java
│       │   │       ├── BookService.java
│       │   │       ├── ShelfService.java
│       │   │       ├── UserService.java
│       │   │       └── impl/
│       │   │           ├── AuthServiceImpl.java
│       │   │           ├── BookServiceImpl.java
│       │   │           ├── ShelfServiceImpl.java
│       │   │           └── UserServiceImpl.java
│       │   └── resources/
│       │       └── application.properties
│       └── test/
│           ├── java/com/heartshelf/
│           │   └── HeartShelfApplicationTests.java
│           └── resources/
│               └── application-test.properties
│
└── frontend/
    ├── package.json
    ├── vite.config.ts
    ├── tailwind.config.js
    ├── tsconfig.json
    ├── index.html
    ├── .env.example
    └── src/
        ├── main.tsx
        ├── App.tsx
        ├── api/
        │   ├── apiClient.ts
        │   ├── authApi.ts
        │   ├── booksApi.ts
        │   ├── shelfApi.ts
        │   └── userApi.ts
        ├── components/
        │   ├── book/
        │   │   ├── BookCard.tsx
        │   │   └── BookGrid.tsx
        │   ├── layout/
        │   │   ├── Footer.tsx
        │   │   ├── Layout.tsx
        │   │   └── Navbar.tsx
        │   ├── shelf/
        │   │   └── ShelfPickerModal.tsx
        │   └── ui/
        │       ├── Button.tsx
        │       ├── FilterBar.tsx
        │       ├── FormElements.tsx
        │       ├── Pagination.tsx
        │       ├── SearchBar.tsx
        │       └── Toast.tsx
        ├── constants/
        │   └── index.ts
        ├── context/
        │   ├── AuthContext.tsx
        │   └── ToastContext.tsx
        ├── hooks/
        │   └── useBooks.ts
        ├── pages/
        │   ├── auth/
        │   │   ├── LoginPage.tsx
        │   │   └── RegisterPage.tsx
        │   ├── BookDetailPage.tsx
        │   ├── DiscoverPage.tsx
        │   ├── HomePage.tsx
        │   ├── NotFoundPage.tsx
        │   ├── ProfilePage.tsx
        │   ├── ShelfPage.tsx
        │   └── StatsPage.tsx
        ├── router/
        │   └── AppRouter.tsx
        ├── styles/
        │   └── globals.css
        ├── types/
        │   └── index.ts
        └── utils/
            └── index.ts
```
