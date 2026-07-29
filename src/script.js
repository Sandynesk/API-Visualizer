import { fetchTodoListAPI } from "../services/todoService.js";
import { fetchProductsAPI, fetchProductsByIdAPI } from "../services/productService.js"

async function initDashboard() {
    try{
        await fetchTodoListAPI();   
        await fetchProductsAPI();
        await fetchProductsByIdAPI();

    }catch(error){
        console.log(error)
    }
}



document.addEventListener('DOMContentLoaded', () => { 
    initDashboard();
});
