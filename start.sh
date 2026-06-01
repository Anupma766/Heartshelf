#!/usr/bin/env bash
# ═══════════════════════════════════════════════════════════════
#  HeartShelf — Local Development Startup Script
#  Usage: chmod +x start.sh && ./start.sh
# ═══════════════════════════════════════════════════════════════

set -e

echo ""
echo "💕 HeartShelf — Local Dev Startup"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"

# ── 1. Start MySQL via Docker ──────────────────────────────────
echo "▶ Starting MySQL (Docker)..."
if ! docker info > /dev/null 2>&1; then
  echo "  ⚠ Docker is not running. Please start Docker and try again."
  exit 1
fi
docker compose up -d mysql
echo "  ✓ MySQL starting at localhost:3306"

# Wait for MySQL to be ready
echo "  ⏳ Waiting for MySQL to be healthy..."
for i in {1..30}; do
  if docker exec heartshelf_mysql mysqladmin ping -h localhost --silent 2>/dev/null; then
    echo "  ✓ MySQL is ready"
    break
  fi
  sleep 2
done

# ── 2. Start Backend ───────────────────────────────────────────
echo ""
echo "▶ Starting Backend (Spring Boot)..."
(
  cd backend
  DB_URL="jdbc:mysql://localhost:3306/heartshelf_db?createDatabaseIfNotExist=true&useSSL=false&serverTimezone=UTC&allowPublicKeyRetrieval=true" \
  DB_USERNAME=root \
  DB_PASSWORD=password \
  JWT_SECRET="HeartShelfSuperSecretKeyThatIsAtLeast256BitsLongForHS256Algorithm2024" \
  CORS_ORIGINS="http://localhost:5173" \
  SEED_DATA=true \
  mvn spring-boot:run -q &
  echo "  ✓ Backend starting at http://localhost:8080"
)

# ── 3. Start Frontend ──────────────────────────────────────────
echo ""
echo "▶ Starting Frontend (Vite)..."
(
  cd frontend
  if [ ! -d "node_modules" ]; then
    echo "  📦 Installing dependencies..."
    npm install --silent
  fi
  npm run dev &
  echo "  ✓ Frontend starting at http://localhost:5173"
)

echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "✅ All services starting up!"
echo ""
echo "   Frontend : http://localhost:5173"
echo "   Backend  : http://localhost:8080"
echo "   phpMyAdmin: http://localhost:8081"
echo ""
echo "   Demo login: demo@heartshelf.com / Demo@12345"
echo ""
echo "   Press Ctrl+C to stop all services."
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"

wait
