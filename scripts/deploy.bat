@echo off
REM ===========================================
REM Windows Deployment Script
REM ===========================================

echo.
echo ========================================
echo  Docker CI/CD Pipeline - Windows Setup
echo ========================================
echo.

REM Check if Docker is running
docker info > nul 2>&1
if errorlevel 1 (
    echo [ERROR] Docker is not running. Please start Docker Desktop.
    pause
    exit /b 1
)

echo [OK] Docker is running

REM Set environment
set ENV=%1
if "%ENV%"=="" set ENV=development

echo [INFO] Environment: %ENV%

REM Navigate to project root
cd /d %~dp0\..

REM Check for .env file
if not exist .env (
    echo [INFO] Creating .env file from template...
    copy .env.example .env
)

REM Choose compose file
if "%ENV%"=="production" (
    set COMPOSE_FILE=docker-compose.prod.yml
) else (
    set COMPOSE_FILE=docker-compose.yml
)

echo [INFO] Using: %COMPOSE_FILE%

REM Build and start
echo.
echo [INFO] Building Docker images...
docker-compose -f %COMPOSE_FILE% build

echo.
echo [INFO] Starting containers...
docker-compose -f %COMPOSE_FILE% up -d

REM Wait for services
echo.
echo [INFO] Waiting for services to start...
timeout /t 10 /nobreak > nul

REM Show status
echo.
echo [INFO] Container Status:
docker-compose -f %COMPOSE_FILE% ps

echo.
echo ========================================
echo  Deployment Complete!
echo ========================================
echo.
echo Access the application:
echo   Frontend:      http://localhost
echo   Backend API:   http://localhost/api
echo   API Docs:      http://localhost/api/docs
echo   Mongo Express: http://localhost:8081
echo.
echo Commands:
echo   View logs:  docker-compose logs -f
echo   Stop:       docker-compose down
echo.

pause
