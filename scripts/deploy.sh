#!/bin/bash

# ===========================================
# Deployment Script
# ===========================================

set -e

echo "🐳 Docker CI/CD Pipeline - Deployment Script"
echo "=============================================="

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Functions
log_info() {
    echo -e "${BLUE}ℹ️  $1${NC}"
}

log_success() {
    echo -e "${GREEN}✅ $1${NC}"
}

log_warning() {
    echo -e "${YELLOW}⚠️  $1${NC}"
}

log_error() {
    echo -e "${RED}❌ $1${NC}"
}

# Check if Docker is running
if ! docker info > /dev/null 2>&1; then
    log_error "Docker is not running. Please start Docker and try again."
    exit 1
fi

log_success "Docker is running"

# Check environment
ENV=${1:-development}
log_info "Deploying to: $ENV"

# Navigate to project root
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$SCRIPT_DIR/.."

# Load environment variables
if [ -f .env ]; then
    log_info "Loading environment variables from .env"
    export $(cat .env | grep -v '#' | xargs)
else
    log_warning ".env file not found. Using defaults."
    cp .env.example .env
    log_info "Created .env from .env.example"
fi

# Choose compose file based on environment
if [ "$ENV" = "production" ]; then
    COMPOSE_FILE="docker-compose.prod.yml"
else
    COMPOSE_FILE="docker-compose.yml"
fi

log_info "Using compose file: $COMPOSE_FILE"

# Pull latest images (if using Docker Hub)
if [ "$PULL_IMAGES" = "true" ]; then
    log_info "Pulling latest images from Docker Hub..."
    docker-compose -f $COMPOSE_FILE pull
fi

# Build images
log_info "Building Docker images..."
docker-compose -f $COMPOSE_FILE build --parallel

# Stop existing containers
log_info "Stopping existing containers..."
docker-compose -f $COMPOSE_FILE down --remove-orphans

# Start containers
log_info "Starting containers..."
docker-compose -f $COMPOSE_FILE up -d

# Wait for services to be healthy
log_info "Waiting for services to be healthy..."
sleep 10

# Health check
log_info "Running health checks..."

# Check backend health
BACKEND_HEALTH=$(curl -s http://localhost:5000/health || echo "failed")
if [[ "$BACKEND_HEALTH" == *"healthy"* ]]; then
    log_success "Backend is healthy"
else
    log_warning "Backend health check failed (may still be starting)"
fi

# Check frontend
FRONTEND_STATUS=$(curl -s -o /dev/null -w "%{http_code}" http://localhost:3000 || echo "000")
if [ "$FRONTEND_STATUS" = "200" ]; then
    log_success "Frontend is running"
else
    log_warning "Frontend not responding yet (may still be starting)"
fi

# Show running containers
echo ""
log_info "Running containers:"
docker-compose -f $COMPOSE_FILE ps

# Show logs hint
echo ""
log_info "To view logs, run: docker-compose logs -f"

# Final summary
echo ""
echo "=============================================="
log_success "Deployment complete!"
echo ""
echo "🌐 Access the application:"
echo "   • Frontend: http://localhost"
echo "   • Backend API: http://localhost/api"
echo "   • API Docs: http://localhost/api/docs"
echo "   • Mongo Express: http://localhost:8081"
echo "   • Redis Commander: http://localhost:8082"
echo ""
