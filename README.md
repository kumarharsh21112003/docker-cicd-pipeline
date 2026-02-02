# 🐳 Docker CI/CD Pipeline Project

<div align="center">

![Docker](https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white)
![GitHub Actions](https://img.shields.io/badge/GitHub_Actions-2088FF?style=for-the-badge&logo=github-actions&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=node.js&logoColor=white)
![React](https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![Redis](https://img.shields.io/badge/Redis-DC382D?style=for-the-badge&logo=redis&logoColor=white)
![Nginx](https://img.shields.io/badge/Nginx-009639?style=for-the-badge&logo=nginx&logoColor=white)

### _Production-Ready CI/CD Pipeline with Docker & GitHub Actions_

</div>

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                        GitHub Actions                           │
│  ┌─────────┐   ┌─────────┐   ┌─────────┐   ┌─────────────────┐  │
│  │  Build  │──▶│  Test   │──▶│  Push   │──▶│  Deploy         │  │
│  │  Stage  │   │  Stage  │   │  to Hub │   │  (docker-compose)│  │
│  └─────────┘   └─────────┘   └─────────┘   └─────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
                                    │
                                    ▼
┌─────────────────────────────────────────────────────────────────┐
│                     Docker Compose Stack                         │
│                                                                   │
│   ┌─────────────────────────────────────────────────────────┐   │
│   │                    Nginx (Port 80)                       │   │
│   │                   Reverse Proxy + SSL                    │   │
│   └─────────────────────────┬───────────────────────────────┘   │
│                             │                                    │
│              ┌──────────────┼──────────────┐                    │
│              │              │              │                    │
│              ▼              ▼              ▼                    │
│   ┌──────────────┐  ┌──────────────┐  ┌──────────────┐         │
│   │   Frontend   │  │   Backend    │  │   API Docs   │         │
│   │   (React)    │  │   (Node.js)  │  │   (Swagger)  │         │
│   │   Port 3000  │  │   Port 5000  │  │   Port 8080  │         │
│   └──────────────┘  └──────┬───────┘  └──────────────┘         │
│                            │                                    │
│              ┌─────────────┼─────────────┐                     │
│              │             │             │                     │
│              ▼             ▼             ▼                     │
│   ┌──────────────┐  ┌──────────────┐  ┌──────────────┐        │
│   │   MongoDB    │  │    Redis     │  │   Mongo      │        │
│   │   Port 27017 │  │   Port 6379  │  │   Express    │        │
│   └──────────────┘  └──────────────┘  └──────────────┘        │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

---

## 📂 Project Structure

```
docker-cicd-pipeline/
├── 📁 .github/
│   └── 📁 workflows/
│       └── 📄 ci-cd.yml         # GitHub Actions workflow
├── 📁 backend/
│   ├── 📁 src/
│   │   ├── 📁 controllers/
│   │   ├── 📁 models/
│   │   ├── 📁 routes/
│   │   ├── 📁 middleware/
│   │   └── 📄 app.js
│   ├── 📄 Dockerfile            # Multi-stage backend build
│   ├── 📄 package.json
│   └── 📄 .dockerignore
├── 📁 frontend/
│   ├── 📁 src/
│   ├── 📁 public/
│   ├── 📄 Dockerfile            # Multi-stage frontend build
│   ├── 📄 package.json
│   └── 📄 .dockerignore
├── 📁 nginx/
│   ├── 📄 nginx.conf            # Reverse proxy config
│   └── 📄 Dockerfile
├── 📁 scripts/
│   ├── 📄 deploy.sh             # Deployment script
│   ├── 📄 backup.sh             # Database backup
│   └── 📄 health-check.sh       # Health monitoring
├── 📄 docker-compose.yml        # Development environment
├── 📄 docker-compose.prod.yml   # Production environment
├── 📄 .env.example              # Environment variables template
└── 📄 README.md
```

---

## 🚀 Quick Start

### Prerequisites

- Docker Desktop installed
- Git installed
- Node.js 18+ (for local development)

### 1️⃣ Clone & Setup

```bash
git clone https://github.com/yourusername/docker-cicd-pipeline.git
cd docker-cicd-pipeline
cp .env.example .env
```

### 2️⃣ Start Development Environment

```bash
# Build and start all services
docker-compose up --build

# Or run in detached mode
docker-compose up -d --build
```

### 3️⃣ Access the Application

| Service          | URL                   |
| ---------------- | --------------------- |
| 🌐 Frontend      | http://localhost      |
| 🔧 Backend API   | http://localhost/api  |
| 📊 API Docs      | http://localhost/docs |
| 🗄️ Mongo Express | http://localhost:8081 |

---

## 🔧 Docker Commands Cheatsheet

```bash
# Build images
docker-compose build

# Start services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down

# Remove volumes (⚠️ deletes data)
docker-compose down -v

# Rebuild specific service
docker-compose up -d --build backend

# Scale services
docker-compose up -d --scale backend=3

# View running containers
docker ps

# Enter container shell
docker exec -it <container_name> sh
```

---

## 🔄 CI/CD Pipeline Stages

### 1. **Build Stage** 🏗️

- Checkout code from GitHub
- Install dependencies
- Run linting (ESLint)
- Build Docker images

### 2. **Test Stage** 🧪

- Run unit tests (Jest)
- Run integration tests
- Generate coverage report
- Security scanning (Trivy)

### 3. **Push Stage** 📦

- Tag Docker images
- Push to Docker Hub
- Update image registry

### 4. **Deploy Stage** 🚀

- SSH into production server
- Pull latest images
- Run docker-compose
- Health check verification

---

## 🛡️ Security Features

- ✅ Multi-stage builds (smaller images)
- ✅ Non-root user in containers
- ✅ Secrets management via environment variables
- ✅ Nginx rate limiting
- ✅ Container vulnerability scanning
- ✅ Docker network isolation

---

## 📊 Monitoring & Logging

The project includes basic monitoring:

- Health check endpoints
- Container resource monitoring
- Centralized logging ready

---

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing`)
5. Open Pull Request

---

## 📝 License

This project is licensed under the MIT License.

---

<div align="center">

**Made with ❤️ for DevOps Learning**

⭐ Star this repo if you found it helpful!

</div>
