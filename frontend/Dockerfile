# ===========================================
# Multi-Stage Dockerfile for React Frontend
# ===========================================

# Stage 1: Base
FROM node:20-alpine AS base
LABEL maintainer="Your Name <your.email@example.com>"
LABEL description="React Frontend for CI/CD Pipeline"

WORKDIR /app

# ===========================================
# Stage 2: Dependencies
# ===========================================
FROM base AS dependencies

COPY package*.json ./
RUN npm ci --silent

# ===========================================
# Stage 3: Development
# ===========================================
FROM base AS development

# Copy dependencies
COPY --from=dependencies /app/node_modules ./node_modules
COPY package*.json ./

# Copy source code
COPY public ./public
COPY src ./src

ENV NODE_ENV=development
ENV PORT=3000

EXPOSE 3000

# Start development server
CMD ["npm", "start"]

# ===========================================
# Stage 4: Build
# ===========================================
FROM dependencies AS build

# Copy source code
COPY public ./public
COPY src ./src

# Set production environment
ENV NODE_ENV=production
ENV GENERATE_SOURCEMAP=false

# Build the application
RUN npm run build

# ===========================================
# Stage 5: Production (Nginx)
# ===========================================
FROM nginx:alpine AS production

# Install dumb-init for signal handling
RUN apk add --no-cache dumb-init

# Copy custom nginx config
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copy built assets from build stage
COPY --from=build /app/build /usr/share/nginx/html

# Create non-root user
RUN addgroup -g 1001 -S nginx-group && \
    adduser -S nginx-app -u 1001 -G nginx-group && \
    chown -R nginx-app:nginx-group /usr/share/nginx/html && \
    chown -R nginx-app:nginx-group /var/cache/nginx && \
    chown -R nginx-app:nginx-group /var/log/nginx && \
    touch /var/run/nginx.pid && \
    chown -R nginx-app:nginx-group /var/run/nginx.pid

EXPOSE 3000

# Health check
HEALTHCHECK --interval=30s --timeout=10s --start-period=5s --retries=3 \
    CMD wget --no-verbose --tries=1 --spider http://localhost:3000/health || exit 1

CMD ["dumb-init", "nginx", "-g", "daemon off;"]
