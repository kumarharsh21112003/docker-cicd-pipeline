import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';

function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await axios.get('/api/v1/products');
      setProducts(response.data.data || []);
    } catch (error) {
      // Use demo data if API is not available
      setProducts(demoProducts);
    } finally {
      setLoading(false);
    }
  };

  const demoProducts = [
    { id: 1, name: 'Docker Desktop Pro', price: 49.99, category: 'software', icon: '🐳' },
    { id: 2, name: 'Kubernetes Cluster', price: 199.99, category: 'infrastructure', icon: '☸️' },
    { id: 3, name: 'CI/CD Pipeline Template', price: 29.99, category: 'devops', icon: '🔄' },
    { id: 4, name: 'Monitoring Stack', price: 79.99, category: 'observability', icon: '📊' },
    { id: 5, name: 'Security Scanner Pro', price: 149.99, category: 'security', icon: '🔒' },
    { id: 6, name: 'Load Balancer Config', price: 39.99, category: 'networking', icon: '⚖️' },
  ];

  const displayProducts = products.length > 0 ? products : demoProducts;

  return (
    <div className="products-page container">
      <div className="products-header">
        <div>
          <h1>
            🛍️ <span className="text-gradient">Products</span>
          </h1>
          <p style={{ color: 'var(--text-muted)' }}>
            DevOps tools and resources from the API
          </p>
        </div>
        <button className="btn btn-primary" onClick={() => toast.info('Create product feature coming soon!')}>
          + Add Product
        </button>
      </div>

      {loading ? (
        <div className="text-center mt-xl">
          <div className="animate-pulse" style={{ fontSize: '3rem' }}>🔄</div>
          <p className="mt-md">Loading products...</p>
        </div>
      ) : (
        <div className="products-grid">
          {displayProducts.map((product) => (
            <div key={product.id || product._id} className="glass-card product-card">
              <div className="product-image">
                {product.icon || '📦'}
              </div>
              <div className="product-info">
                <span className="product-category">{product.category}</span>
                <h3>{product.name}</h3>
                <p className="product-price">
                  ${product.price?.toFixed(2)}
                </p>
              </div>
              <button 
                className="btn btn-outline mt-md" 
                style={{ width: '100%' }}
                onClick={() => toast.success(`Added ${product.name} to cart!`)}
              >
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      )}

      <div className="glass-card mt-xl" style={{ textAlign: 'center' }}>
        <h3>💡 API Integration</h3>
        <p style={{ color: 'var(--text-muted)', margin: 0 }}>
          This page fetches data from <code>/api/v1/products</code>. 
          Start the backend to see real data!
        </p>
      </div>
    </div>
  );
}

export default Products;
