import { addToCart } from './cartService.js';

export async function fetchProductsAPI() {
    try {
        const response = await fetch('https://dummyjson.com/products');
        const data = await response.json();
        
        renderAPI(data.products);
    } catch (error) {
        console.error("Erro ao buscar produtos:", error);
    }
}

export async function fetchProductsByIdAPI(id) {
    // Se nenhum id for fornecido, não faz a requisição para evitar erro 404
    if (!id) return;
    
    try {
        const response = await fetch(`https://dummyjson.com/products/${id}`);   
        const data = await response.json();
        
        // Passamos o objeto do produto recebido diretamente
        renderProductByIdAPI(data);
    } catch (error) {
        console.error(`Erro ao buscar produto ${id}:`, error);
    }
}

export async function searchProductByNameAPI(name) {

    if(!name) return;

    try{
        const response = await fetch(`https://dummyjson.com/products/search?q=${name}`);
        const data = await response.json();
        
        renderAPI(data.products);
    }catch(error){
        console.error(`Erro ao buscar produto ${name}:`, error);
    }
}

// Renderiza a lista completa de produtos
function renderAPI(productsList) {
    const container = document.getElementById('products-container');
    if (!container) return;

    let isExpanded = false;
    const INITIAL_COUNT = 6;
    const totalProducts = productsList.length;
    const hasMore = totalProducts > INITIAL_COUNT;

    // função para renderizar os produtos
    const renderGrid = () => {
        container.innerHTML = '';

        // Cabeçalho da Seção de Produtos (CLI Style)
        const header = document.createElement('div');
        header.className = 'col-span-1 md:col-span-2 flex items-center justify-between mb-4 text-xs';
        header.innerHTML = `
            <div class="flex items-center gap-2 text-zinc-500">
                <span class="text-[#d97757]">--</span>
                <span>encontrados [${totalProducts}] registros</span>
            </div>
        `;
        container.appendChild(header);

        const productsToShow = isExpanded ? productsList : productsList.slice(0, INITIAL_COUNT);

        productsToShow.forEach(product => {
            const card = document.createElement('div');
            card.className = 'bg-[#2f2d2a] border border-[#3a3834] rounded-xl p-4 hover:border-[#d97757]/50 transition-colors flex flex-col justify-between group cursor-pointer';
            
            card.innerHTML = `
                <div>
                    <div class="flex items-center justify-between mb-3 text-xs font-mono">
                        <span class="text-zinc-600">ID:${product.id}</span>
                        <span class="text-zinc-500">[${product.category}]</span>
                    </div>
                    <h3 class="text-sm font-medium text-zinc-200 group-hover:text-zinc-50 transition-colors mb-2">> ${product.title}</h3>
                    <p class="text-zinc-500 text-xs leading-relaxed line-clamp-2 font-mono">${product.description}</p>
                </div>
                <div class="flex items-center justify-between mt-4 pt-4 border-t border-zinc-800/50 text-xs font-mono">
                    <span class="text-[#d97757]">$${product.price}</span>
                    <span class="opacity-0 group-hover:opacity-100 transition-opacity text-zinc-400">./detalhes</span>
                </div>
            `;
            container.appendChild(card);
        });

        if (hasMore) {
            const btnContainer = document.createElement('div');
            btnContainer.className = 'col-span-1 md:col-span-2 flex justify-start mt-4';
            
            const btnVerMais = document.createElement('button');
            btnVerMais.className = 'text-xs text-[#d97757] hover:text-white transition-colors border-b border-transparent hover:border-[#d97757] pb-0.5 cursor-pointer';
            
            if (isExpanded) {
                btnVerMais.innerHTML = `> recolher_registros`;
            } else {
                btnVerMais.innerHTML = `> mostrar_mais_registros (${totalProducts - INITIAL_COUNT})`;
            }

            btnVerMais.addEventListener('click', () => {
                isExpanded = !isExpanded;
                renderGrid();
            });

            btnContainer.appendChild(btnVerMais);
            container.appendChild(btnContainer);
        }
    }

    renderGrid();
}

// Renderiza um único produto específico
function renderProductByIdAPI(product) {
    const container = document.getElementById('products-container');
    if(!container) return;
    container.innerHTML = '';

    const card = document.createElement('div');
    card.className = 'w-full bg-[#2f2d2a] border border-[#d97757] rounded-xl p-4 flex flex-col justify-between group cursor-pointer';
    
    card.innerHTML = `
        <div>
            <div class="flex items-center justify-between mb-3 text-xs font-mono">
                <span class="text-[#d97757]">[REGISTRO_ÚNICO]</span>
                <span class="text-zinc-500">ID:${product.id}</span>
            </div>
            <h2 class="text-zinc-100 font-medium text-lg mb-2">> ${product.title}</h2>
            <p class="text-zinc-500 text-sm font-mono leading-relaxed mb-4">${product.description}</p>
        </div>
        <div class="flex items-center justify-between mt-4 pt-4 border-t border-zinc-800/50 text-xs font-mono">
            <span class="text-[#d97757] text-sm">$${product.price}</span>
            <span class="text-zinc-600">ESTOQUE:${product.stock}</span>
        </div>
    `;

    container.appendChild(card);
}

export function searchProduct(product) {

    // só o tratamento de erro pra caso seja espaço vazio
    if (!product || product.trim() === '') {
        fetchProductsAPI();
        return;
    }

    try{
        
        const container = document.getElementById('products-container');
        if(!container) return;
        container.innerHTML = '';
    
        if(!isNaN(product)){
            fetchProductsByIdAPI(product);
        }else{
            searchProductByNameAPI(product);
        }

    }catch(error){
        console.log(error);
    }




    
    
}

document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('product-search-input');
    const searchBtn = document.getElementById('product-search-btn');
    
    if (searchInput) {
        let debounceTimer;

        // Ouve cada letra digitada no input
        searchInput.addEventListener('input', () => {
            // Cancela a busca agendada anteriormente
            clearTimeout(debounceTimer);

            // Agenda uma nova busca para daqui a 500ms (meio segundo)
            debounceTimer = setTimeout(() => {
                searchProduct(searchInput.value);
            }, 500); // 500 milissegundos
        });
    }

    if (searchBtn && searchInput) {
        searchBtn.addEventListener('click', () => {
            searchProduct(searchInput.value);
        });
    }
});

// Renderiza a lista de produtos na interface do E-Commerce com suporte a "Ver mais"
export function renderEcommerceProducts(productsList) {
    const container = document.getElementById('ecommerce-products-container');
    if (!container) return;

    let isExpanded = false;
    const INITIAL_COUNT = 3;
    const totalProducts = productsList.length;
    const hasMore = totalProducts > INITIAL_COUNT;

    const renderList = () => {
        container.innerHTML = '';

        const productsToShow = isExpanded ? productsList : productsList.slice(0, INITIAL_COUNT);

        productsToShow.forEach(product => {
            const article = document.createElement('article');
            article.className = 'bg-white border border-gray-200 rounded-lg overflow-hidden flex flex-col md:flex-row p-3 md:p-4 gap-4 md:gap-6 font-sans';
            
            article.innerHTML = `
                <div class="md:w-[220px] shrink-0 flex items-center justify-center p-2 rounded-lg bg-white">
                    <img src="${product.thumbnail}" alt="${product.title}" class="max-h-[220px] w-auto object-contain">
                </div>

                <div class="flex-1 flex flex-col justify-start">
                    <h2 class="text-[#007185] hover:text-[#c45500] hover:underline cursor-pointer text-base md:text-lg font-medium leading-tight mb-1">
                        ${product.title}
                    </h2>
                    
                    <div class="mb-2 flex items-start text-[#0f1111]">
                        <span class="text-xs font-medium pt-1">R$</span>
                        <span class="text-3xl font-medium leading-none">${product.price}</span>
                    </div>
                    
                    <p class="text-sm text-gray-600 mb-3">${product.description}</p>
                    <div class="text-xs text-[#007600] font-medium mb-3">Em estoque (${product.stock} unidades)</div>

                    <div class="mt-auto flex flex-wrap gap-2">
                        <button data-id="${product.id}" class="add-to-cart-btn bg-[#ffd814] hover:bg-[#F7CA00] border border-[#FCD200] rounded-full py-2 px-5 text-sm font-medium text-[#0f1111] shadow-sm transition-colors cursor-pointer">
                            Adicionar ao carrinho
                        </button>
                        <button data-id="${product.id}" class="view-item-btn bg-gray-100 hover:bg-gray-200 border border-gray-300 rounded-full py-2 px-5 text-sm font-medium text-gray-700 shadow-sm transition-colors cursor-pointer">
                            Ver item
                        </button>
                    </div>
                </div>
            `;
            container.appendChild(article);
        });

        // Botão "Ver mais" / "Recolher"
        if (hasMore) {
            const btnWrapper = document.createElement('div');
            btnWrapper.className = 'w-full flex justify-center mt-2';

            const btnVerMais = document.createElement('button');
            btnVerMais.className = 'w-full bg-white hover:bg-gray-50 border border-gray-300 rounded-lg py-2.5 px-4 text-sm font-medium text-[#007185] hover:text-[#c45500] shadow-sm transition-colors cursor-pointer flex items-center justify-center gap-2';

            if (isExpanded) {
                btnVerMais.innerHTML = `
                    <span>Recolher lista de produtos</span>
                    <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M5 15l7-7 7 7"/></svg>
                `;
            } else {
                btnVerMais.innerHTML = `
                    <span>Ver mais produtos (${totalProducts - INITIAL_COUNT} restantes)</span>
                    <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7"/></svg>
                `;
            }

            btnVerMais.addEventListener('click', () => {
                isExpanded = !isExpanded;
                renderList();
            });

            btnWrapper.appendChild(btnVerMais);
            container.appendChild(btnWrapper);
        }
    };

    // Redireciona para a página de detalhes ou adiciona ao carrinho
    container.onclick = (e) => {
        const btnView = e.target.closest('.view-item-btn');
        if (btnView) {
            const id = btnView.getAttribute('data-id');
            window.location.href = `product-detail.html?id=${id}`;
            return;
        }

        const btnAdd = e.target.closest('.add-to-cart-btn');
        if (btnAdd) {
            const id = parseInt(btnAdd.getAttribute('data-id'));
            const product = productsList.find(p => p.id === id);
            if (product) {
                addToCart(product);
            }
        }
    };

    renderList();
}

// Busca e renderiza os detalhes de um produto específico na página product-detail.html
export async function fetchAndRenderProductDetail() {
    const container = document.getElementById('product-detail-container');
    if (!container) return;

    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id') || 1;

    const headerBadge = document.getElementById('product-id-badge-header');
    if (headerBadge) headerBadge.textContent = `ID: ${productId}`;

    try {
        const response = await fetch(`https://dummyjson.com/products/${productId}`);
        if (!response.ok) throw new Error('Produto não encontrado');
        const product = await response.json();

        container.innerHTML = `
            <div class="max-w-[1500px] mx-auto bg-white p-4 text-[#0f1111] font-sans">
                <!-- Breadcrumbs (Simulado) -->
                <div class="text-xs text-gray-500 mb-4 hover:underline cursor-pointer">
                    Página Inicial > ${product.category.charAt(0).toUpperCase() + product.category.slice(1)} > ${product.brand || 'Marca Exclusiva'}
                </div>
                
                <div class="flex flex-col lg:flex-row gap-8">
                    <!-- Coluna Esquerda - Imagens -->
                    <div class="lg:w-2/5 flex gap-4">
                        <!-- Miniaturas -->
                        <div class="hidden md:flex flex-col gap-2 w-16">
                            ${(product.images || []).map(img => `
                                <div class="border border-gray-300 hover:border-[#e77600] hover:shadow-[0_0_3px_2px_rgba(228,121,17,0.5)] rounded-md overflow-hidden cursor-pointer p-1">
                                    <img src="${img}" class="w-full h-auto object-contain">
                                </div>
                            `).join('')}
                        </div>
                        <!-- Imagem Principal -->
                        <div class="flex-1 flex justify-center items-start">
                            <img src="${product.thumbnail}" alt="${product.title}" class="max-h-[500px] w-auto object-contain">
                        </div>
                    </div>

                    <!-- Coluna Central - Detalhes do Produto -->
                    <div class="lg:w-1/3 flex flex-col flex-1">
                        <div class="border-b border-gray-200 pb-3 mb-3">
                            <h1 class="text-[24px] leading-tight font-medium text-[#0f1111] mb-1">${product.title}</h1>
                            <a href="#" class="text-sm text-[#007185] hover:text-[#c45500] hover:underline">Visite a loja da ${product.brand || 'DummyJSON'}</a>
                            
                            <!-- Avaliações -->
                            <div class="flex items-center gap-4 mt-2 text-sm">
                                <div class="flex items-center gap-1">
                                    <span class="text-[#ffa41c] text-lg">★★★★<span class="text-gray-300">★</span></span>
                                    <span class="text-[#007185] hover:text-[#c45500] hover:underline cursor-pointer ml-1">${product.rating || 4.5}</span>
                                </div>
                            </div>
                        </div>

                        <!-- Preço -->
                        <div class="mb-4">
                            ${product.discountPercentage ? `<div class="text-sm text-gray-500 line-through">De: R$ ${(product.price / (1 - product.discountPercentage/100)).toFixed(2)}</div>` : ''}
                            <div class="flex items-baseline gap-2">
                                ${product.discountPercentage ? `<span class="text-3xl font-light text-[#cc0c39]">-${Math.round(product.discountPercentage)}%</span>` : ''}
                                <span class="flex items-start">
                                    <span class="text-sm mt-1">R$</span>
                                    <span class="text-3xl font-medium">${product.price.toString().split('.')[0]}</span>
                                    <span class="text-sm mt-1">${product.price.toString().split('.')[1] || '00'}</span>
                                </span>
                            </div>
                            <div class="text-sm text-gray-600 mt-1">
                                Pagamentos e segurança <span class="text-[#007185] cursor-pointer hover:underline">ⓘ</span>
                            </div>
                        </div>

                        <!-- Detalhes em Tabela -->
                        <div class="text-sm mb-4">
                            <table class="w-full text-left border-collapse">
                                <tbody>
                                    <tr class="mb-1"><th class="py-1 font-bold w-1/3 text-gray-700">Marca</th><td class="py-1">${product.brand || 'N/A'}</td></tr>
                                    <tr class="mb-1"><th class="py-1 font-bold text-gray-700">Categoria</th><td class="py-1">${product.category}</td></tr>
                                    <tr class="mb-1"><th class="py-1 font-bold text-gray-700">Garantia</th><td class="py-1">${product.warrantyInformation || 'N/A'}</td></tr>
                                </tbody>
                            </table>
                        </div>

                        <hr class="border-gray-200 mb-4">
                        
                        <!-- Sobre este item -->
                        <div>
                            <h3 class="font-bold text-base mb-2">Sobre este item</h3>
                            <ul class="list-disc pl-5 text-sm space-y-1 text-[#0f1111]">
                                <li>${product.description}</li>
                                <li>Produto de alta qualidade com ${product.stock} unidades disponíveis no estoque atual.</li>
                                <li>Ideal para quem busca eficiência e praticidade no dia a dia.</li>
                            </ul>
                        </div>
                    </div>

                    <!-- Coluna Direita - Buy Box -->
                    <div class="lg:w-1/4">
                        <div class="border border-gray-300 rounded-lg p-4 bg-white shadow-sm">
                            <div class="flex items-start gap-1 mb-2">
                                <span class="text-sm mt-1">R$</span>
                                <span class="text-2xl font-bold text-[#0f1111]">${product.price.toString().split('.')[0]}</span>
                                <span class="text-sm mt-1">${product.price.toString().split('.')[1] || '00'}</span>
                            </div>
                            
                            <div class="text-sm text-[#007185] hover:text-[#c45500] hover:underline cursor-pointer mb-2">
                                Entrega GRÁTIS: <span class="text-[#0f1111] font-bold">Terça-feira, 25 de Julho</span>
                            </div>
                            <div class="text-sm mb-4 flex items-center gap-1">
                                <span class="text-gray-500">Ou entrega mais rápida:</span>
                                <span class="font-bold text-[#007185]">Amanhã</span>
                            </div>

                            <div class="text-lg text-[#007600] font-medium mb-3">Em estoque</div>

                            <div class="text-sm mb-4">
                                <label for="quantity" class="text-gray-700 mr-2">Quantidade:</label>
                                <select id="quantity" class="border border-gray-300 rounded-md p-1 bg-gray-100 focus:outline-none focus:ring-2 focus:ring-[#007185] cursor-pointer">
                                    <option value="1">1</option>
                                    <option value="2">2</option>
                                    <option value="3">3</option>
                                    <option value="4">4</option>
                                    <option value="5">5</option>
                                </select>
                            </div>

                            <div class="space-y-2 text-sm text-[#0f1111]">
                                <button id="add-detail-to-cart-btn" class="w-full bg-[#ffd814] hover:bg-[#f7ca00] active:border-[#e77600] active:shadow-[0_0_3px_2px_rgba(228,121,17,0.5)] border border-transparent rounded-full py-1.5 px-3 shadow-sm transition-all cursor-pointer flex justify-center items-center">
                                    Adicionar ao carrinho
                                </button>
                                <button class="w-full bg-[#ffa41c] hover:bg-[#fa8900] active:border-[#e77600] active:shadow-[0_0_3px_2px_rgba(228,121,17,0.5)] border border-transparent rounded-full py-1.5 px-3 shadow-sm transition-all cursor-pointer flex justify-center items-center">
                                    Comprar agora
                                </button>
                            </div>

                            <div class="mt-4 text-xs text-gray-500 space-y-1">
                                <div class="flex justify-between"><span>Enviado por</span><span class="text-[#0f1111]">Amazon.com.br</span></div>
                                <div class="flex justify-between"><span>Vendido por</span><span class="text-[#0f1111]">Amazon.com.br</span></div>
                                <div class="flex justify-between"><span>Pagamento</span><span class="text-[#007185] hover:underline cursor-pointer">Transação Segura</span></div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Divisor -->
                <hr class="border-gray-200 my-8">

                <!-- Seção: Comprados juntos frequentemente -->
                <div class="mb-10">
                    <h2 class="text-xl font-bold text-[#cc6600] mb-4">Comprados juntos frequentemente</h2>
                    <div class="flex items-center gap-6">
                        <!-- Imagens -->
                        <div class="flex items-center gap-4">
                            <img src="${product.thumbnail}" class="w-28 h-28 object-contain">
                            <span class="text-2xl text-gray-400">+</span>
                            <img src="https://cdn.dummyjson.com/products/images/smartphones/iPhone%20X/thumbnail.png" class="w-28 h-28 object-contain">
                            <span class="text-2xl text-gray-400">+</span>
                            <img src="https://cdn.dummyjson.com/products/images/laptops/MacBook%20Pro%2014%20Inch%20(2021)/thumbnail.png" class="w-28 h-28 object-contain">
                        </div>
                        
                        <!-- Preço Total e Botão -->
                        <div class="flex flex-col">
                            <div class="text-sm text-gray-600 mb-1">Preço total:</div>
                            <div class="text-[#B12704] text-lg font-bold mb-3">R$ ${(product.price + 899.99 + 1999.99).toFixed(2)}</div>
                            <button class="bg-[#ffd814] hover:bg-[#f7ca00] border border-[#fcd200] rounded-full py-1.5 px-6 text-sm font-medium shadow-sm transition-colors cursor-pointer w-fit">
                                Adicionar os 3 ao carrinho
                            </button>
                        </div>
                    </div>
                </div>

                <hr class="border-gray-200 my-8">

                <!-- Seção: Produtos relacionados a este item -->
                <div class="mb-10">
                    <h2 class="text-xl font-bold text-[#cc6600] mb-4">Produtos patrocinados relacionados a este item</h2>
                    <div class="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                        <!-- Mock Card 1 -->
                        <div class="flex flex-col cursor-pointer hover:shadow-md p-2 transition-shadow rounded">
                            <img src="https://cdn.dummyjson.com/products/images/beauty/Essence%20Mascara%20Lash%20Princess/thumbnail.png" class="w-full h-32 object-contain mb-2">
                            <a href="#" class="text-sm text-[#007185] hover:text-[#c45500] hover:underline line-clamp-2 mb-1">Essence Mascara Lash Princess</a>
                            <div class="text-[#ffa41c] text-xs mb-1">★★★★☆ <span class="text-[#007185]">1.245</span></div>
                            <div class="text-[#B12704] font-bold">R$ 9.99</div>
                        </div>
                        <!-- Mock Card 2 -->
                        <div class="flex flex-col cursor-pointer hover:shadow-md p-2 transition-shadow rounded">
                            <img src="https://cdn.dummyjson.com/products/images/fragrances/Chanel%20Coco%20Noir%20Eau%20De/thumbnail.png" class="w-full h-32 object-contain mb-2">
                            <a href="#" class="text-sm text-[#007185] hover:text-[#c45500] hover:underline line-clamp-2 mb-1">Chanel Coco Noir Perfume</a>
                            <div class="text-[#ffa41c] text-xs mb-1">★★★★★ <span class="text-[#007185]">842</span></div>
                            <div class="text-[#B12704] font-bold">R$ 129.99</div>
                        </div>
                        <!-- Mock Card 3 -->
                        <div class="flex flex-col cursor-pointer hover:shadow-md p-2 transition-shadow rounded">
                            <img src="https://cdn.dummyjson.com/products/images/furniture/Annibale%20Colombo%20Bed/thumbnail.png" class="w-full h-32 object-contain mb-2">
                            <a href="#" class="text-sm text-[#007185] hover:text-[#c45500] hover:underline line-clamp-2 mb-1">Cama Annibale Colombo Bed</a>
                            <div class="text-[#ffa41c] text-xs mb-1">★★★☆☆ <span class="text-[#007185]">12</span></div>
                            <div class="text-[#B12704] font-bold">R$ 1899.99</div>
                        </div>
                        <!-- Mock Card 4 -->
                        <div class="flex flex-col cursor-pointer hover:shadow-md p-2 transition-shadow rounded">
                            <img src="https://cdn.dummyjson.com/products/images/groceries/Apple/thumbnail.png" class="w-full h-32 object-contain mb-2">
                            <a href="#" class="text-sm text-[#007185] hover:text-[#c45500] hover:underline line-clamp-2 mb-1">Maçã Fresca Importada (Kg)</a>
                            <div class="text-[#ffa41c] text-xs mb-1">★★★★☆ <span class="text-[#007185]">9,431</span></div>
                            <div class="text-[#B12704] font-bold">R$ 1.99</div>
                        </div>
                        <!-- Mock Card 5 -->
                        <div class="flex flex-col cursor-pointer hover:shadow-md p-2 transition-shadow rounded">
                            <img src="https://cdn.dummyjson.com/products/images/home-decoration/Plant%20Pot/thumbnail.png" class="w-full h-32 object-contain mb-2">
                            <a href="#" class="text-sm text-[#007185] hover:text-[#c45500] hover:underline line-clamp-2 mb-1">Vaso de Planta Decorativo</a>
                            <div class="text-[#ffa41c] text-xs mb-1">★★★★★ <span class="text-[#007185]">450</span></div>
                            <div class="text-[#B12704] font-bold">R$ 14.99</div>
                        </div>
                        <!-- Mock Card 6 -->
                        <div class="flex flex-col cursor-pointer hover:shadow-md p-2 transition-shadow rounded">
                            <img src="https://cdn.dummyjson.com/products/images/kitchen-accessories/Boxed%20Blender/thumbnail.png" class="w-full h-32 object-contain mb-2">
                            <a href="#" class="text-sm text-[#007185] hover:text-[#c45500] hover:underline line-clamp-2 mb-1">Liquidificador Boxed Blender</a>
                            <div class="text-[#ffa41c] text-xs mb-1">★★★★☆ <span class="text-[#007185]">1,102</span></div>
                            <div class="text-[#B12704] font-bold">R$ 39.99</div>
                        </div>
                    </div>
                </div>

            </div>
        `;

        const btnAddDetail = document.getElementById('add-detail-to-cart-btn');
        if (btnAddDetail) {
            btnAddDetail.onclick = () => {
                const qtySelect = document.getElementById('quantity');
                const qty = qtySelect ? parseInt(qtySelect.value) : 1;
                addToCart(product, qty);
            };
        }

    } catch (error) {
        console.error("Erro ao carregar detalhes do produto:", error);
        container.innerHTML = `<div class="text-center py-8 text-red-600 font-bold">Erro ao carregar detalhes do produto ID: ${productId}</div>`;
    }
}



