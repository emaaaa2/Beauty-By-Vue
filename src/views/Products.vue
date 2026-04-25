<template>
  <!-- search bar -->
  <form class="max-w-md mx-auto mt-5">
    <label for="default-search"
      class="mb-2 text-sm font-medium text-gray-900 sr-only dark:text-white">Search</label>
    <div class="relative">
      <div class="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
        <svg class="w-4 h-4 text-gray-500 dark:text-gray-400" aria-hidden="true"
          xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 20">
          <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
            d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z" />
        </svg>
      </div>
      <input v-model="search" type="search" id="default-search"
        class="block w-full p-4 ps-10 text-sm text-gray-900 border border-gray-300 rounded-lg bg-gray-50 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
        placeholder="Search By Name..." />
    </div>
  </form>

  <!-- table -->
  <div class="relative overflow-x-auto mt-5 w-3/4 mx-auto rounded-2xl">
    <table class="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
      <caption class="p-5 text-lg font-semibold text-left rtl:text-right text-gray-900 bg-white dark:text-white dark:bg-gray-800">
        Our Products
        <p class="mt-1 text-sm font-normal text-gray-500 dark:text-gray-400">
         List of all products available in our store. You can view, edit, or delete any product from the list.
        </p>
      </caption>
      <thead class="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
        <tr>
          <th scope="col" class="px-6 py-3">#</th>
          <th scope="col" class="px-6 py-3">Product Name</th>
          <th scope="col" class="px-6 py-3">Image</th>
          <th scope="col" class="px-6 py-3">Price</th>
          <th scope="col" class="px-6 py-3">Category</th>
          <th scope="col" class="px-6 py-3">Brand</th>
          <th scope="col" class="px-6 py-3">Actions</th>
        </tr>
      </thead>
      <tbody>
        <tr v-if="isLoading" class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200">
          <td colspan="7" class="px-6 py-4 text-center text-2xl text-white font-medium">
            <div class="flex flex-col justify-center items-center gap-4">
              <div class="size-16 border-b-4 border-blue-600 rounded-full animate-spin"></div>
              <p>Loading products...</p>
            </div>
          </td>
        </tr>

        <tr v-if="!isLoading && filteredProducts.length === 0"
          class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200">
          <td colspan="7" class="px-6 py-4 text-center font-medium text-gray-500 dark:text-gray-400">
            {{ search ? `No products found matching your search "${search}"` : "No products available" }}
          </td>
        </tr>

        <template v-else>
          <tr v-for="product in filteredProducts" :key="product.id"
            class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700 transition">
            <td class="px-6 py-4 font-medium text-gray-900 dark:text-white">
              {{ product.id }}
            </td>
            <td class="px-6 py-4 font-medium text-gray-900 dark:text-white">
              {{ product.title }}
            </td>
            <td class="px-6 py-4">
              <img :src="product.thumbnail" :alt="product.title" class="w-16 h-16 object-cover rounded-lg">
             </td>
            <td class="px-6 py-4 text-green-600 dark:text-green-400 font-bold">
              ${{ product.price }}
             </td>
            <td class="px-6 py-4">
              <span class="px-2 py-1 text-xs rounded-full bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300">
                {{ product.category }}
              </span>
             </td>
            <td class="px-6 py-4">
              {{ product.brand}}
             </td>
            <td class="px-6 py-4 whitespace-nowrap">
              <button @click="openUpdateModal(product)"
                class="bg-yellow-500 hover:bg-yellow-700 text-white font-bold py-2 px-4 rounded-lg mr-2 transition duration-300">
                Edit
              </button>
              <button @click="handleDelete(product.id)"
                class="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded-lg mr-2 transition duration-300">
                Delete
              </button>
              <router-link :to="`/products/${product.id}`"
                class="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg transition duration-300">
                View 
              </router-link>
            </td>
           </tr>
        </template>
      </tbody>
    </table>
  </div>

<!--update -->

  <div v-if="showModal" class="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50" @click.self="closeModal">
    <div class="relative top-20 mx-auto p-5 border w-full max-w-md shadow-lg rounded-md bg-white dark:bg-gray-800">
      <div class="flex justify-between items-center mb-4">
        <h3 class="text-lg font-bold text-gray-900 dark:text-white">Edit Product</h3>
        <button @click="closeModal" class="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
      
      <form @submit.prevent="updateProduct">
        <div class="mb-4">
          <label class="block text-gray-700 dark:text-gray-300 text-sm font-bold mb-2">Product Name</label>
          <input v-model="updatedProduct.title" type="text" required
            class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white">
        </div>
        
        <div class="mb-4">
          <label class="block text-gray-700 dark:text-gray-300 text-sm font-bold mb-2">Price ($)</label>
          <input v-model="updatedProduct.price" type="number" step="0.01" required
            class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white">
        </div>
        
        <div class="mb-4">
          <label class="block text-gray-700 dark:text-gray-300 text-sm font-bold mb-2">Category</label>
          <input v-model="updatedProduct.category" type="text" required
            class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white">
        </div>
        
        <div class="mb-4">
          <label class="block text-gray-700 dark:text-gray-300 text-sm font-bold mb-2">Brand</label>
          <input v-model="updatedProduct.brand" type="text"
            class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white">
        </div>
        
        <div class="mb-4">
          <label class="block text-gray-700 dark:text-gray-300 text-sm font-bold mb-2">Image URL</label>
          <input v-model="updatedProduct.thumbnail" type="url"
            class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white">
        </div>
        
        <div class="flex justify-end gap-2">
          <button type="button" @click="closeModal"
            class="px-4 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600 transition">
            Cancel
          </button>
          <button type="submit"
            class="px-4 py-2 bg-yellow-500 text-white rounded-md hover:bg-yellow-600 transition">
            Update
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script>
import axios from 'axios';

export default {
  name: "Products",
  data() {
    return {
      products: [],
      search: "",
      isLoading: true,
      showModal: false,
      updatedProduct: {
        id: null,
        title: '',
        price: '',
        category: '',
        brand: '',
        thumbnail: ''
      }
    }
  },
  computed: {
    filteredProducts() {
      if (!this.search) return this.products;
      return this.products.filter(product => 
        product.title.toLowerCase().includes(this.search.toLowerCase())
      );
    }
  },
  methods: {
    async fetchProducts() {
      try {
        this.isLoading = true;
        const response = await axios.get('http://localhost:3000/products');
        this.products = response.data;
      } catch (error) {
        console.error(error);
      } finally {
        this.isLoading = false;
      }
    },
    
    openUpdateModal(product) {
      this.updatedProduct = { ...product }; 
      this.showModal = true;
    },
    
    closeModal() {
      this.showModal = false;
      this.updatedProduct = {
        id: "",
        title: '',
        price: '',
        category: '',
        brand: '',
        thumbnail: ''
      };
    },
    
    async updateProduct() {
      try {
        const response = await axios.put(`http://localhost:3000/products/${this.updatedProduct.id}`, this.updatedProduct);
        
        const index = this.products.findIndex(p => p.id === this.updatedProduct.id);
        if (index !== -1) {
          this.products[index] = response.data;
        }
        
        this.closeModal();
      } catch (error) {
        console.error(error);
      }
    },
    
    async handleDelete(id) {
        try {
          await axios.delete(`http://localhost:3000/products/${id}`);
          this.products = this.products.filter(p => p.id !== id);
        } catch (error) {
          console.error(error);
        }
      }
    
  },
  mounted() { 
    this.fetchProducts();
  }
}
</script>

<style scoped>
</style>