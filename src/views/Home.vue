<template>
  <div class="home">
    <!-- Hero Section -->
    <section class="hero-section">
      <div class="hero-content">
        <div class="hero-badge">
          <span>✨ Beauty Manager</span>
        </div>
        <h1 class="hero-title">
          Manage Your 
          <span class="accent">Beauty Products</span> 
          with Ease
        </h1>
        <div class="hero-actions">
          <router-link to="/products" class="btn-primary">Browse Products</router-link>
        </div>
      </div>
    </section>

    <!-- Stats Cards -->
    <section class="stats-section">
      <div class="stat-card" v-for="stat in stats" :key="stat.label">
        <div class="stat-icon">{{ stat.icon }}</div>
        <div class="stat-info">
          <span class="stat-value" v-if="!isLoading">{{ stat.value }}</span>
          <span class="stat-value loading-pulse" v-else>—</span>
          <span class="stat-label">{{ stat.label }}</span>
        </div>
      </div>
    </section>

    <!-- Featured Products -->
    <section class="featured-section">
      <div class="section-header">
        <h2 class="section-title">Featured Products</h2>
        <router-link to="/products" class="see-all">See all →</router-link>
      </div>

      <div v-if="isLoading" class="loading-grid">
        <div class="skeleton-card" v-for="n in 3" :key="n"></div>
      </div>

      <div v-else-if="featuredProducts.length === 0" class="empty-state">
        <span class="empty-icon">💄</span>
        <p>No products yet. <router-link to="/addProduct">Add your first one!</router-link></p>
      </div>

      <div v-else class="products-grid">
        <div
          class="product-card"
          v-for="product in featuredProducts"
          :key="product.id"
        >
          <div class="card-img-wrap">
            <img :src="product.thumbnail || 'https://via.placeholder.com/300x200?text=Beauty+Product'" :alt="product.title" class="card-img" />
            <span class="card-badge">{{ product.category }}</span>
          </div>
          <div class="card-body">
            <h3 class="card-title">{{ product.title }}</h3>
            <p class="card-brand">{{ product.brand || 'Beauty Brand' }}</p>
            <div class="card-footer">
              <span class="card-price">${{ product.price }}</span>
              <div class="card-actions">
                <router-link :to="`/products/${product.id}`" class="action-btn view">View</router-link>
                <button @click="handleDelete(product.id)" class="action-btn delete">Delete</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="cta-section">
      <div class="cta-box">
        <div class="cta-text">
          <h3>Ready to add a new product?</h3>
          <p>Fill out the form and your product will be live instantly.</p>
        </div>
        <router-link to="/addProduct" class="btn-primary cta-btn">Add Product →</router-link>
      </div>
    </section>
  </div>
</template>

<script>
import axios from 'axios';

const API = 'http://localhost:3000/products';

export default {
  name: "Home",
  data() {
    return {
      products: [],
      isLoading: true,
    };
  },
  computed: {
    featuredProducts() {
      return this.products.slice(0, 6);
    },
    totalStock() {
      return this.products.reduce((sum, p) => sum + (p.stock || 0), 0);
    },
    avgPrice() {
      if (!this.products.length) return '0.00';
      const avg = this.products.reduce((sum, p) => sum + (p.price || 0), 0) / this.products.length;
      return avg.toFixed(2);
    },
    categories() {
      return [...new Set(this.products.map(p => p.category).filter(Boolean))].length;
    },
    stats() {
      return [
        { icon: '💄', label: 'Total Products', value: this.products.length },
        { icon: '🌸', label: 'Categories', value: this.categories },
        { icon: '💅', label: 'Total Stock', value: this.totalStock },
        { icon: '💰', label: 'Avg. Price', value: `$${this.avgPrice}` },
      ];
    }
  },
  methods: {
    async fetchProducts() {
      try {
        this.isLoading = true;
        const { data } = await axios.get(API);
        this.products = data;
      } catch (e) {
        console.error(e);
      } finally {
        this.isLoading = false;
      }
    },
    async handleDelete(id) {
      if (!confirm('Delete this product?')) return;
      try {
        await axios.delete(`${API}/${id}`);
        this.products = this.products.filter(p => p.id !== id);
      } catch (e) {
        console.error(e);
      }
    }
  },
  mounted() {
    this.fetchProducts();
  }
};
</script>

<style scoped>
/* ── Base ─────────────────────────────────────── */
.home {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  color: #2d1b3c;
  background: linear-gradient(135deg, #fef9f5 0%, #fff5f7 100%);
  min-height: 100vh;
}

/* ── Hero Section ─────────────────────────────────────── */
.hero-section {
  background: linear-gradient(135deg, #f5e6f3 0%, #ffe6f0 50%, #fce4ec 100%);
  padding: 60px 40px 80px;
  text-align: center;
  position: relative;
  overflow: hidden;
}

.hero-content {
  max-width: 700px;
  margin: 0 auto;
  position: relative;
  z-index: 1;
}

.hero-badge {
  display: inline-block;
  background: rgba(236, 72, 153, 0.15);
  color: #db2777;
  font-size: 13px;
  font-weight: 600;
  padding: 6px 18px;
  border-radius: 20px;
  margin-bottom: 20px;
  backdrop-filter: blur(10px);
}

.hero-title {
  font-size: clamp(32px, 5vw, 48px);
  font-weight: 700;
  line-height: 1.2;
  margin: 0 0 16px;
  color: #2d1b3c;
}

.accent {
  color: #db2777;
  position: relative;
  display: inline-block;
}

.hero-sub {
  font-size: 16px;
  color: #6b4e71;
  margin-bottom: 32px;
  line-height: 1.6;
}

/* ── Buttons ──────────────────────────────────── */
.btn-primary {
  display: inline-block;
  background: #db2777;
  color: white;
  padding: 10px 28px;
  border-radius: 25px;
  font-weight: 600;
  font-size: 14px;
  text-decoration: none;
  transition: all 0.2s ease;
  box-shadow: 0 2px 8px rgba(219, 39, 119, 0.2);
}

.btn-primary:hover {
  background: #be1866;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(219, 39, 119, 0.3);
}

.btn-secondary {
  display: inline-block;
  background: rgba(219, 39, 119, 0.1);
  color: #db2777;
  padding: 10px 28px;
  border-radius: 25px;
  font-weight: 600;
  font-size: 14px;
  text-decoration: none;
  border: 1px solid rgba(219, 39, 119, 0.3);
  transition: all 0.2s ease;
}

.btn-secondary:hover {
  background: rgba(219, 39, 119, 0.15);
  transform: translateY(-2px);
}

.hero-actions {
  display: flex;
  gap: 16px;
  justify-content: center;
  flex-wrap: wrap;
}

/* ── Stats Section ────────────────────────────────────── */
.stats-section {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 20px;
  padding: 0 40px;
  max-width: 1100px;
  margin: -40px auto 0;
  position: relative;
  z-index: 2;
}

.stat-card {
  background: white;
  border-radius: 16px;
  padding: 20px;
  display: flex;
  align-items: center;
  gap: 16px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.06);
  transition: transform 0.2s, box-shadow 0.2s;
}

.stat-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 6px 20px rgba(219, 39, 119, 0.1);
}

.stat-icon {
  font-size: 32px;
}

.stat-value {
  display: block;
  font-size: 24px;
  font-weight: 700;
  color: #2d1b3c;
  line-height: 1.2;
}

.stat-label {
  display: block;
  font-size: 11px;
  color: #a085a8;
  font-weight: 500;
  margin-top: 4px;
  letter-spacing: 0.3px;
}

.loading-pulse {
  animation: pulse 1.5s ease-in-out infinite;
  color: #d1c0d6;
}

@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
}

/* ── Featured Section ─────────────────────────────────── */
.featured-section {
  max-width: 1100px;
  margin: 60px auto;
  padding: 0 40px;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  margin-bottom: 28px;
}

.section-title {
  font-size: 22px;
  font-weight: 700;
  color: #2d1b3c;
  margin: 0;
}

.see-all {
  color: #db2777;
  text-decoration: none;
  font-weight: 500;
  font-size: 14px;
  transition: opacity 0.2s;
}

.see-all:hover {
  opacity: 0.7;
}

/* Loading Skeletons */
.loading-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 24px;
}

.skeleton-card {
  height: 320px;
  border-radius: 16px;
  background: linear-gradient(90deg, #f0e6f0 25%, #faf0f5 50%, #f0e6f0 75%);
  background-size: 200% 100%;
  animation: shimmer 1.5s infinite;
}

@keyframes shimmer {
  0% { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}

/* Empty State */
.empty-state {
  text-align: center;
  padding: 50px 20px;
  color: #a085a8;
  background: white;
  border-radius: 16px;
}

.empty-icon {
  font-size: 48px;
  display: block;
  margin-bottom: 12px;
}

.empty-state a {
  color: #db2777;
  font-weight: 500;
  text-decoration: none;
}

/* Products Grid */
.products-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 24px;
}

.product-card {
  background: white;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
  transition: all 0.2s ease;
}

.product-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 24px rgba(219, 39, 119, 0.12);
}

.card-img-wrap {
  position: relative;
  height: 180px;
  background: #faf0f5;
  overflow: hidden;
}

.card-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.product-card:hover .card-img {
  transform: scale(1.05);
}

.card-badge {
  position: absolute;
  top: 12px;
  left: 12px;
  background: rgba(219, 39, 119, 0.9);
  color: white;
  font-size: 10px;
  font-weight: 600;
  padding: 4px 10px;
  border-radius: 12px;
  text-transform: capitalize;
  backdrop-filter: blur(4px);
}

.card-body {
  padding: 16px;
}

.card-title {
  font-size: 15px;
  font-weight: 600;
  color: #2d1b3c;
  margin: 0 0 4px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.card-brand {
  font-size: 12px;
  color: #a085a8;
  margin: 0 0 12px;
}

.card-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 8px;
}

.card-price {
  font-size: 18px;
  font-weight: 700;
  color: #db2777;
}

.card-actions {
  display: flex;
  gap: 8px;
}

.action-btn {
  font-size: 12px;
  font-weight: 600;
  padding: 5px 12px;
  border-radius: 20px;
  border: none;
  cursor: pointer;
  text-decoration: none;
  transition: all 0.2s ease;
}

.action-btn:hover {
  transform: scale(0.98);
}

.action-btn.view {
  background: #fce4ec;
  color: #db2777;
}

.action-btn.delete {
  background: #fee2e2;
  color: #dc2626;
}

/* ── CTA Section ────────────────────────────────────── */
.cta-section {
  max-width: 1100px;
  margin: 0 auto 60px;
  padding: 0 40px;
}

.cta-box {
  background: linear-gradient(135deg, #f5e6f3 0%, #ffe6f0 100%);
  border-radius: 20px;
  padding: 36px 48px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 24px;
  flex-wrap: wrap;
}

.cta-text h3 {
  font-size: 20px;
  font-weight: 700;
  color: #2d1b3c;
  margin: 0 0 6px;
}

.cta-text p {
  color: #6b4e71;
  font-size: 14px;
  margin: 0;
}

.cta-btn {
  background: #db2777;
  white-space: nowrap;
}

.cta-btn:hover {
  background: #be1866;
}

/* ── Responsive ────────────────────────────────────── */
@media (max-width: 640px) {
  .hero-section {
    padding: 50px 20px 70px;
  }
  
  .stats-section {
    padding: 0 20px;
    gap: 16px;
  }
  
  .featured-section,
  .cta-section {
    padding: 0 20px;
  }
  
  .cta-box {
    flex-direction: column;
    text-align: center;
    padding: 30px 24px;
  }
  
  .products-grid {
    gap: 16px;
  }
  
  .stat-card {
    padding: 16px;
  }
  
  .stat-value {
    font-size: 20px;
  }
  
  .stat-icon {
    font-size: 28px;
  }
}
</style>