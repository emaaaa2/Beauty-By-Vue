<template>
  <form action="" @submit.prevent="handleSubmit(formValues)">
    <fieldset class="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4 mx-auto">
      <legend class="fieldset-legend">Add Product</legend>

      <label class="label">Title</label>
      <input type="text" class="input" placeholder="title" v-model="formValues.title" />

      <label class="label">Description</label>
      <input type="text" class="input" placeholder="description" v-model="formValues.description" />

      <label class="label">Category</label>
      <input type="text" class="input" placeholder="category" v-model="formValues.category" />

      <label class="label">Brand</label>
      <input type="text" class="input" placeholder="brand" v-model="formValues.brand" />

      <label class="label">Rating</label>
      <input step="any" type="number" class="input" placeholder="rating" v-model="formValues.rating" />

      <label class="label">Price</label>
      <input step="any" type="number" class="input" placeholder="price" v-model="formValues.price" />

      <label class="label">Stock</label>
      <input type="number" class="input" placeholder="stock" v-model="formValues.stock" />

      <label class="label">Discount Percentage</label>
      <input step="any" type="number" class="input" placeholder="discount" v-model="formValues.discountPercentage" />

      <label class="label">Thumbnail</label>
      <input type="text" class="input" placeholder="thumbnail" v-model="formValues.thumbnail" />

      <label class="label">Images</label>
      <input type="text" class="input" placeholder="image 1" v-model="formValues.images[0]" />
      <input type="text" class="input" placeholder="image 2" v-model="formValues.images[1]" />
      <input type="text" class="input" placeholder="image 3" v-model="formValues.images[2]" />

      <button type="submit" class="btn btn-neutral mt-4">Add</button>
    </fieldset>
  </form>
</template>

<script>
import { addProduct } from '../services/productServices';

export default {
  name: "AddProduct",
  data() {
    return {
      formValues: {
        title: "",
        description: "",
        category: "",
        brand: "",
        rating: 0,
        price: 0,
        stock: 0,
        discountPercentage: 0,
        thumbnail: "",
        images: []
      }
    }
  },
  methods: {
    async handleSubmit(product) {
      try {
        await addProduct(product)
        this.$router.push("/products")
      }
      catch (err) {
        console.log(err);
      }
    }
  }
}
</script>

<style scoped></style>