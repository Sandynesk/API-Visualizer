// Escreva as funções de requisição à API do carrinho aqui!

let currentCart = null;

export async function fetchCartProductsAPI() {
    try {
        const response = await fetch(`https://dummyjson.com/carts/1`);
        const data = await response.json();

        currentCart = data;
        renderCart(currentCart);

        // Vincula o botão de limpar carrinho (se existir na página)
        const clearBtn = document.getElementById('clear-cart-btn');
        if (clearBtn && !clearBtn.hasAttribute('data-bound')) {
            clearBtn.addEventListener('click', emptyCart);
            clearBtn.setAttribute('data-bound', 'true');
        }

        // Delegação de eventos para remover itens individuais do carrinho
        const cartContainer = document.getElementById('cart-items-container');
        if (cartContainer && !cartContainer.hasAttribute('data-bound')) {
            cartContainer.addEventListener('click', (e) => {
                const removeBtn = e.target.closest('.remove-item-btn');
                if (removeBtn) {
                    const productId = parseInt(removeBtn.getAttribute('data-id'));
                    removeFromCart(productId);
                }
            });
            cartContainer.setAttribute('data-bound', 'true');
        }

        return currentCart.products;
    } catch(error) {
        console.error(`Erro ao buscar carrinho:`, error);
    }
}

export function emptyCart() {
    if (!currentCart) return;
    currentCart.products = [];
    currentCart.total = 0;
    currentCart.discountedTotal = 0;
    currentCart.totalProducts = 0;
    currentCart.totalQuantity = 0;
    renderCart(currentCart);
}

export function addToCart(product, quantity = 1) {
    if (!currentCart) {
        currentCart = { id: 1, products: [], total: 0, discountedTotal: 0, totalProducts: 0, totalQuantity: 0 };
    }
    
    const existingProduct = currentCart.products.find(p => p.id === product.id);
    if (existingProduct) {
        existingProduct.quantity += quantity;
        existingProduct.total = existingProduct.price * existingProduct.quantity;
    } else {
        currentCart.products.push({
            id: product.id,
            title: product.title,
            price: product.price,
            quantity: quantity,
            total: product.price * quantity,
            discountPercentage: product.discountPercentage || 0,
            discountedPrice: product.price, 
            thumbnail: product.thumbnail
        });
    }

    // Recalcula totais
    currentCart.totalQuantity = currentCart.products.reduce((acc, p) => acc + p.quantity, 0);
    currentCart.totalProducts = currentCart.products.length;
    currentCart.total = currentCart.products.reduce((acc, p) => acc + p.total, 0);
    currentCart.discountedTotal = currentCart.total;

    renderCart(currentCart);
}

export function removeFromCart(productId) {
    if (!currentCart) return;

    currentCart.products = currentCart.products.filter(p => p.id !== productId);

    // Recalcula totais
    currentCart.totalQuantity = currentCart.products.reduce((acc, p) => acc + p.quantity, 0);
    currentCart.totalProducts = currentCart.products.length;
    currentCart.total = currentCart.products.reduce((acc, p) => acc + p.total, 0);
    currentCart.discountedTotal = currentCart.total;

    renderCart(currentCart);
}

function renderCart(cart){
    const container = document.getElementById('cart-items-container');
    if(!container) return;
    
    const cartIdBadge = document.getElementById('cart-id-badge');
    const totalQuantity = document.getElementById('cart-total-quantity');
    const navCartCount = document.getElementById('nav-cart-count');
    const discountedTotal = document.getElementById('cart-discounted-total');
    if (cartIdBadge) cartIdBadge.textContent = `ID: ${cart.id || 1}`;
    if (totalQuantity) totalQuantity.textContent = cart.totalQuantity || 0;
    if (navCartCount) navCartCount.textContent = cart.totalQuantity || 0;
    if (discountedTotal) discountedTotal.textContent = `$${(cart.discountedTotal || 0).toFixed(2)}`;
    
    container.innerHTML = '';
    
    if (!cart.products || cart.products.length === 0) {
        container.innerHTML = `<div class="text-center py-4 text-gray-500 text-sm">Carrinho vazio</div>`;
        return;
    }

    
    cart.products.forEach(product => {
        const card = document.createElement('div');
        card.className = 'flex items-center justify-between gap-3 text-xs border-b border-gray-100 pb-3';
        
        card.innerHTML = `
            <img src="${product.thumbnail}" alt="${product.title}" class="w-12 h-12 object-contain rounded bg-gray-50 border border-gray-200">
            <div class="flex-1 min-w-0">
                <h4 class="font-medium text-[#0f1111] truncate">${product.title}</h4>
                <div class="flex items-center gap-2">
                    <p class="text-gray-500">Qtd: ${product.quantity} x $${product.price}</p>
                    <span class="text-gray-300">|</span>
                    <button data-id="${product.id}" class="remove-item-btn text-[#007185] hover:text-[#c45500] hover:underline cursor-pointer">Excluir</button>
                </div>
            </div>
            <span class="font-bold text-[#B12704]">$${product.total.toFixed(2)}</span>
        `;
        container.appendChild(card);
    });

}
