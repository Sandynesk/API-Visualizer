import { fetchTodoListAPI } from "./services/todoService.js";
import { fetchProductsAPI, fetchProductsByIdAPI, renderEcommerceProducts, fetchAndRenderProductDetail } from "./services/productService.js";
import { fetchCartProductsAPI } from "./services/cartService.js";

async function initDashboard() {
    if (!document.getElementById('products-container')) return;
    try {
        await fetchTodoListAPI();   
        await fetchProductsAPI();
        await fetchProductsByIdAPI();
    } catch (error) {
        console.log(error);
    }
}

async function initEcommerce() {
    if (!document.getElementById('ecommerce-products-container')) return;
    try {
        await fetchCartProductsAPI();

        const response = await fetch('https://dummyjson.com/products');
        const data = await response.json();
        renderEcommerceProducts(data.products);
    } catch (error) {
        console.log(error);
    }
}

async function initProductDetail() {
    if (!document.getElementById('product-detail-container')) return;
    try {
        await fetchAndRenderProductDetail();
    } catch (error) {
        console.log(error);
    }
}

document.addEventListener('DOMContentLoaded', () => { 
    initDashboard();
    initEcommerce();
    initProductDetail();
});

