// ===========================================
// MongoDB Initialization Script
// ===========================================

// Switch to the database
db = db.getSiblingDB('cicd_pipeline');

// Create collections with validation
db.createCollection('users', {
  validator: {
    $jsonSchema: {
      bsonType: 'object',
      required: ['name', 'email', 'password'],
      properties: {
        name: {
          bsonType: 'string',
          description: 'Name is required'
        },
        email: {
          bsonType: 'string',
          pattern: '^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$',
          description: 'Must be a valid email'
        },
        password: {
          bsonType: 'string',
          minLength: 8,
          description: 'Password must be at least 8 characters'
        },
        role: {
          enum: ['user', 'admin', 'moderator'],
          description: 'Role must be user, admin, or moderator'
        }
      }
    }
  }
});

db.createCollection('products', {
  validator: {
    $jsonSchema: {
      bsonType: 'object',
      required: ['name', 'price', 'category'],
      properties: {
        name: {
          bsonType: 'string',
          description: 'Product name is required'
        },
        price: {
          bsonType: 'number',
          minimum: 0,
          description: 'Price must be a positive number'
        },
        category: {
          enum: ['electronics', 'clothing', 'books', 'home', 'sports', 'other'],
          description: 'Must be a valid category'
        }
      }
    }
  }
});

// Create indexes
db.users.createIndex({ email: 1 }, { unique: true });
db.users.createIndex({ role: 1 });
db.users.createIndex({ createdAt: -1 });

db.products.createIndex({ name: 'text', description: 'text' });
db.products.createIndex({ category: 1 });
db.products.createIndex({ price: 1 });
db.products.createIndex({ createdAt: -1 });

// Insert sample admin user (password: Admin123!)
db.users.insertOne({
  name: 'Admin User',
  email: 'admin@example.com',
  password: '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/X4c9xYlGqMnPz.YhC', // Admin123!
  role: 'admin',
  isActive: true,
  isVerified: true,
  createdAt: new Date(),
  updatedAt: new Date()
});

// Insert sample products
db.products.insertMany([
  {
    name: 'Docker Desktop Pro',
    description: 'Professional Docker development environment with Kubernetes support',
    price: 49.99,
    category: 'software',
    stock: 100,
    isActive: true,
    rating: { average: 4.8, count: 150 },
    createdBy: db.users.findOne({ email: 'admin@example.com' })._id,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    name: 'Kubernetes Cluster Kit',
    description: 'Complete Kubernetes setup with monitoring and logging stack',
    price: 199.99,
    category: 'infrastructure',
    stock: 50,
    isActive: true,
    rating: { average: 4.9, count: 89 },
    createdBy: db.users.findOne({ email: 'admin@example.com' })._id,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    name: 'CI/CD Pipeline Template',
    description: 'Production-ready CI/CD pipeline with GitHub Actions',
    price: 29.99,
    category: 'devops',
    stock: 200,
    isActive: true,
    rating: { average: 4.7, count: 234 },
    createdBy: db.users.findOne({ email: 'admin@example.com' })._id,
    createdAt: new Date(),
    updatedAt: new Date()
  }
]);

print('✅ Database initialized successfully!');
print('📧 Admin email: admin@example.com');
print('🔑 Admin password: Admin123!');
