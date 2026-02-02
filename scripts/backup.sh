#!/bin/bash

# ===========================================
# Database Backup Script
# ===========================================

set -e

echo "🗄️ MongoDB Backup Script"
echo "========================="

# Configuration
BACKUP_DIR="./backups"
DATE=$(date +%Y-%m-%d_%H-%M-%S)
BACKUP_NAME="mongodb_backup_$DATE"
CONTAINER_NAME="mongodb"
DATABASE_NAME="cicd_pipeline"

# Colors
GREEN='\033[0;32m'
BLUE='\033[0;34m'
NC='\033[0m'

log_info() {
    echo -e "${BLUE}ℹ️  $1${NC}"
}

log_success() {
    echo -e "${GREEN}✅ $1${NC}"
}

# Create backup directory if it doesn't exist
mkdir -p $BACKUP_DIR

# Check if container is running
if ! docker ps | grep -q $CONTAINER_NAME; then
    echo "❌ MongoDB container is not running!"
    exit 1
fi

log_info "Creating backup: $BACKUP_NAME"

# Create backup using mongodump
docker exec $CONTAINER_NAME mongodump \
    --db $DATABASE_NAME \
    --archive=/tmp/$BACKUP_NAME.archive \
    --gzip

# Copy backup from container to host
docker cp $CONTAINER_NAME:/tmp/$BACKUP_NAME.archive $BACKUP_DIR/

# Cleanup container temp file
docker exec $CONTAINER_NAME rm /tmp/$BACKUP_NAME.archive

log_success "Backup created: $BACKUP_DIR/$BACKUP_NAME.archive"

# Keep only last 7 backups
log_info "Cleaning old backups (keeping last 7)..."
ls -t $BACKUP_DIR/*.archive 2>/dev/null | tail -n +8 | xargs -r rm

# Show backup size
BACKUP_SIZE=$(du -h $BACKUP_DIR/$BACKUP_NAME.archive | cut -f1)
echo ""
echo "📦 Backup Details:"
echo "   • Name: $BACKUP_NAME.archive"
echo "   • Size: $BACKUP_SIZE"
echo "   • Location: $BACKUP_DIR/"
echo ""

# Restore command hint
echo "To restore this backup, run:"
echo "  docker exec -i mongodb mongorestore --archive --gzip < $BACKUP_DIR/$BACKUP_NAME.archive"
