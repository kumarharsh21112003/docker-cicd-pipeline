# ===========================================
# Multi-Stage Dockerfile for Node.js Backend
# ===========================================

# Stage 1: Base
FROM node:20-alpine AS base
LABEL maintainer="Your Name <your.email@example.com>"
LABEL description="Node.js Backend API for CI/CD Pipeline"

# Install dumb-init for proper signal handling
RUN apk add --no-cache dumb-init curl

# Create app directory
WORKDIR /app

# Create non-root user for security
RUN addgroup -g 1001 -S nodejs && \
    adduser -S nodeapp -u 1001 -G nodejs

# ===========================================
# Stage 2: Dependencies
# ===========================================
FROM base AS dependencies

# Copy package files
COPY package*.json ./

# Install all dependencies (including devDependencies)
RUN npm ci --silent

# ===========================================
# Stage 3: Development
# ===========================================
FROM base AS development

# Copy dependencies from previous stage
COPY --from=dependencies /app/node_modules ./node_modules
COPY package*.json ./

# Copy source code
COPY src ./src

# Development doesn't need ownership changes for hot-reload
ENV NODE_ENV=development
ENV PORT=5000

EXPOSE 5000

# Use nodemon for hot-reload in development
CMD ["dumb-init", "npx", "nodemon", "src/app.js"]

# ===========================================
# Stage 4: Build (for production)
# ===========================================
FROM dependencies AS build

# Copy source code
COPY src ./src

# If you have TypeScript or build step, do it here
# RUN npm run build

# Prune dev dependencies
RUN npm prune --production

# ===========================================
# Stage 5: Production
# ===========================================
FROM base AS production

# Set production environment
ENV NODE_ENV=production
ENV PORT=5000

# Copy package files
COPY package*.json ./

# Copy production dependencies and built code
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/src ./src

# Change ownership to non-root user
RUN chown -R nodeapp:nodejs /app

# Switch to non-root user
USER nodeapp

EXPOSE 5000

# Health check
HEALTHCHECK --interval=30s --timeout=10s --start-period=30s --retries=3 \
    CMD curl -f http://localhost:5000/health || exit 1

# Start the application
CMD ["dumb-init", "node", "src/app.js"]
