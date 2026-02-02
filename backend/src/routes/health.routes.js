// ===========================================
// Health Check Routes
// ===========================================

const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');
const os = require('os');

/**
 * @swagger
 * /health:
 *   get:
 *     summary: Basic health check
 *     tags: [Health]
 *     responses:
 *       200:
 *         description: Service is healthy
 */
router.get('/health', (req, res) => {
  res.status(200).json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
  });
});

/**
 * @swagger
 * /health/detailed:
 *   get:
 *     summary: Detailed health check with dependencies
 *     tags: [Health]
 *     responses:
 *       200:
 *         description: Detailed health status
 */
router.get('/health/detailed', async (req, res) => {
  const healthStatus = {
    status: 'healthy',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    environment: process.env.NODE_ENV || 'development',
    version: process.env.API_VERSION || '1.0.0',
    services: {},
    system: {},
  };

  // Check MongoDB
  try {
    const mongoState = mongoose.connection.readyState;
    healthStatus.services.mongodb = {
      status: mongoState === 1 ? 'connected' : 'disconnected',
      host: mongoose.connection.host || 'N/A',
    };
  } catch (error) {
    healthStatus.services.mongodb = {
      status: 'error',
      error: error.message,
    };
  }

  // Check Redis (if available)
  try {
    const { redisClient } = require('../config/redis');
    if (redisClient) {
      const pong = await redisClient.ping();
      healthStatus.services.redis = {
        status: pong === 'PONG' ? 'connected' : 'disconnected',
      };
    } else {
      healthStatus.services.redis = {
        status: 'not configured',
      };
    }
  } catch (error) {
    healthStatus.services.redis = {
      status: 'error',
      error: error.message,
    };
  }

  // System info
  healthStatus.system = {
    hostname: os.hostname(),
    platform: os.platform(),
    arch: os.arch(),
    cpus: os.cpus().length,
    memory: {
      total: `${Math.round(os.totalmem() / 1024 / 1024)} MB`,
      free: `${Math.round(os.freemem() / 1024 / 1024)} MB`,
      used: `${Math.round((os.totalmem() - os.freemem()) / 1024 / 1024)} MB`,
    },
    loadAverage: os.loadavg(),
  };

  // Determine overall status
  const allServicesHealthy = Object.values(healthStatus.services).every(
    (service) => service.status === 'connected' || service.status === 'not configured'
  );

  if (!allServicesHealthy) {
    healthStatus.status = 'degraded';
  }

  const statusCode = healthStatus.status === 'healthy' ? 200 : 503;
  res.status(statusCode).json(healthStatus);
});

/**
 * @swagger
 * /ready:
 *   get:
 *     summary: Readiness probe for Kubernetes
 *     tags: [Health]
 *     responses:
 *       200:
 *         description: Service is ready
 *       503:
 *         description: Service is not ready
 */
router.get('/ready', async (req, res) => {
  try {
    // Check MongoDB connection
    const mongoReady = mongoose.connection.readyState === 1;
    
    if (mongoReady) {
      res.status(200).json({ status: 'ready' });
    } else {
      res.status(503).json({ status: 'not ready', reason: 'Database not connected' });
    }
  } catch (error) {
    res.status(503).json({ status: 'not ready', error: error.message });
  }
});

/**
 * @swagger
 * /live:
 *   get:
 *     summary: Liveness probe for Kubernetes
 *     tags: [Health]
 *     responses:
 *       200:
 *         description: Service is alive
 */
router.get('/live', (req, res) => {
  res.status(200).json({ status: 'alive' });
});

module.exports = router;
