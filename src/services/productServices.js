import axios from "axios";

const API = "http://localhost:3000/products";

export const getAllProducts = () => axios.get(API);

export const deleteProduct = (id) => axios.delete(`${API}/${id}`);

export const getProductById = (id) => axios.get(`${API}/${id}`);

export const addProduct = (product) => axios.post(API, product);
