#!/bin/bash

# ===========================================
# Health Check Script
# ===========================================

echo "💚 Docker CI/CD Pipeline - Health Check"
echo "========================================"

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m'

# Check function
check_service() {
    local name=$1
    local url=$2
    local expected=$3
    
    response=$(curl -s -o /dev/null -w "%{http_code}" $url 2>/dev/null || echo "000")
    
    if [ "$response" = "$expected" ] || [ "$response" = "200" ]; then
        echo -e "${GREEN}✅ $name: healthy (HTTP $response)${NC}"
        return 0
    else
        echo -e "${RED}❌ $name: unhealthy (HTTP $response)${NC}"
        return 1
    fi
}

# Check container
check_container() {
    local name=$1
    
    if docker ps --format '{{.Names}}' | grep -q "^${name}$"; then
        status=$(docker inspect --format='{{.State.Health.Status}}' $name 2>/dev/null || echo "running")
        echo -e "${GREEN}✅ $name: $status${NC}"
        return 0
    else
        echo -e "${RED}❌ $name: not running${NC}"
        return 1
    fi
}

echo ""
echo "📦 Container Status:"
echo "--------------------"
check_container "nginx-proxy"
check_container "frontend-app"
check_container "backend-api"
check_container "mongodb"
check_container "redis-cache"
check_container "mongo-express"

echo ""
echo "🌐 Service Endpoints:"
echo "---------------------"
check_service "Nginx" "http://localhost/health" "200"
check_service "Backend API" "http://localhost:5000/health" "200"
check_service "Frontend" "http://localhost:3000" "200"

echo ""
echo "📊 Resource Usage:"
echo "------------------"
docker stats --no-stream --format "table {{.Name}}\t{{.CPUPerc}}\t{{.MemUsage}}" 2>/dev/null || echo "Unable to get stats"

echo ""
echo "🔍 Detailed Health (Backend):"
echo "-----------------------------"
curl -s http://localhost:5000/health/detailed 2>/dev/null | head -20 || echo "Backend not responding"

echo ""
echo "========================================"
echo "Health check complete!"
