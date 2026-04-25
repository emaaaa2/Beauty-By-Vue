<template>
  <div class="max-w-4xl mx-auto px-4 py-8">
    <!-- Loading State -->
    <div v-if="isLoading" class="flex flex-col justify-center items-center gap-4 min-h-[400px]">
      <div class="size-16 border-b-4 border-blue-600 rounded-full animate-spin"></div>
      <p class="text-gray-500 dark:text-gray-400">Loading product details...</p>
    </div>

    <!-- Product Details -->
    <div v-else-if="product" class="card bg-base-100 w-full shadow-xl mx-auto">
      <!-- Image Carousel -->
      <div class="relative">
        <div class="carousel w-full h-96 bg-gray-100 dark:bg-gray-800 rounded-t-xl overflow-hidden">
          <div v-for="(img, index) in product.images" :key="index" 
               class="carousel-item w-full h-full flex items-center justify-center"
               :class="{ 'hidden': currentIndex !== index }">
            <img :src="img" :alt="product.title" class="object-contain w-full h-full">
          </div>
        </div>
        
        <!-- Carousel Navigation Buttons -->
        <div class="absolute left-0 right-0 top-1/2 -translate-y-1/2 flex justify-between px-4">
          <button @click="prevImage" 
                  class="btn btn-circle bg-black/50 hover:bg-black/70 text-white border-0">
            ❮
          </button>
          <button @click="nextImage" 
                  class="btn btn-circle bg-black/50 hover:bg-black/70 text-white border-0">
            ❯
          </button>
        </div>
      </div>

      <!-- Carousel Indicators -->
      <div class="flex w-full justify-center gap-2 py-4 bg-gray-50 dark:bg-gray-800">
        <button @click="currentIndex = index" 
                v-for="(img, index) in product.images" :key="index"
                :class="[
                  'btn btn-sm',
                  currentIndex === index ? 'btn-primary' : 'btn-ghost'
                ]">
          {{ index + 1 }}
        </button>
      </div>

      <!-- Product Info -->
      <div class="card-body">
        <div class="flex justify-between items-start flex-wrap gap-4">
          <h2 class="card-title text-2xl font-bold text-gray-900 dark:text-white">
            {{ product.title }}
          </h2>
          <div class="badge badge-secondary badge-lg">
            {{ product.rating }} ⭐
          </div>
        </div>

        <!-- Brand and Category -->
        <div class="flex flex-wrap gap-2 mt-2">
          <div class="badge badge-outline badge-md">
            {{ product.brand }}
          </div>
          <div class="badge badge-outline badge-md">
            {{ product.category }}
          </div>
        </div>

        <!-- Description -->
        <p class="text-gray-600 dark:text-gray-300 mt-4 leading-relaxed">
          {{ product.description }}
        </p>

        <!-- Product Details Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
          <div>
            <span class="text-sm text-gray-500 dark:text-gray-400">Price:</span>
            <p class="text-2xl font-bold text-green-600 dark:text-green-400">${{ product.price }}</p>
          </div>
          <div>
            <span class="text-sm text-gray-500 dark:text-gray-400">Discount:</span>
            <p class="text-lg font-semibold text-blue-600 dark:text-blue-400">{{ product.discountPercentage }}% OFF</p>
          </div>
          <div>
            <span class="text-sm text-gray-500 dark:text-gray-400">Stock Status:</span>
            <p :class="[
              'text-lg font-semibold',
              product.stock > 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
            ]">
              {{ product.stock > 0 ? `In Stock (${product.stock} units)` : 'Out of Stock' }}
            </p>
          </div>
          <div>
            <span class="text-sm text-gray-500 dark:text-gray-400">SKU:</span>
            <p class="text-sm font-mono">{{ product.sku }}</p>
          </div>
          <div>
            <span class="text-sm text-gray-500 dark:text-gray-400">Warranty:</span>
            <p class="text-sm">{{ product.warrantyInformation }}</p>
          </div>
          <div>
            <span class="text-sm text-gray-500 dark:text-gray-400">Shipping:</span>
            <p class="text-sm">{{ product.shippingInformation }}</p>
          </div>
        </div>

        <!-- Return Policy -->
        <div v-if="product.returnPolicy" class="mt-4 p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
          <span class="text-sm font-semibold text-yellow-700 dark:text-yellow-400">Return Policy:</span>
          <p class="text-sm text-yellow-600 dark:text-yellow-300">{{ product.returnPolicy }}</p>
        </div>

        <!-- Action Buttons -->
        <div class="card-actions justify-end mt-6">
          <router-link to="/products" 
                       class="btn btn-outline btn-primary">
            Back to Products
          </router-link>
          
        </div>
      </div>
    </div>

    <!-- Not Found -->
    <div v-else class="text-center py-12">
      <div class="text-6xl mb-4">🔍</div>
      <h2 class="text-2xl font-bold text-gray-900 dark:text-white mb-2">Product Not Found</h2>
      <p class="text-gray-500 dark:text-gray-400 mb-4">The product you're looking for doesn't exist or has been removed.</p>
      <router-link to="/products" class="btn btn-primary">
        Browse Products
      </router-link>
    </div>
  </div>
</template>

<script>
import axios from 'axios';

export default {
  name: "ProductDetails",
  data() {
    return {
      product: null,
      currentIndex: 0,
      isLoading: true
    }
  },
  computed: {
    productId() {
      return this.$route.params.id;
    }
  },
  methods: {
    async fetchProduct() {
      try {
        this.isLoading = true;
        const response = await axios.get(`http://localhost:3000/products/${this.productId}`);
        this.product = response.data;
        this.currentIndex = 0; 
      } catch (error) {
        console.error(error);
        this.product = null;
      } finally {
        this.isLoading = false;
      }
    },
    
    nextImage() {
      if (this.product && this.product.images) {
        if (this.currentIndex < this.product.images.length - 1) {
          this.currentIndex++;
        } else {
          this.currentIndex = 0; 
        }
      }
    },
    
    prevImage() {
      if (this.product && this.product.images) {
        if (this.currentIndex > 0) {
          this.currentIndex--;
        } else {
          this.currentIndex = this.product.images.length - 1;
        }
      }
    }
    
  
  },
  watch: {
    productId: {
      handler() {
        if (this.productId) {
          this.fetchProduct();
        }
      },
      immediate: true
    }
  }
}
</script>

<style scoped>
.carousel-item {
  transition: all 0.3s ease;
}

.btn-circle {
  border-radius: 9999px;
  width: 2.5rem;
  height: 2.5rem;
  padding: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.card {
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.card:hover {
  transform: translateY(-4px);
  box-shadow: 0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1);
}
</style>