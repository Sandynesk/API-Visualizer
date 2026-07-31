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

        // Cabeçalho da Seção de Produtos
        const header = document.createElement('div');
        header.className = 'col-span-1 sm:col-span-2 lg:col-span-3 flex items-center justify-between mb-2 mt-4';
        header.innerHTML = `
            <div class="flex items-center gap-3">
                <div class="w-8 h-8 rounded-lg flex items-center justify-center bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 shadow-lg shadow-indigo-500/10">
                    <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                    </svg>
                </div>
                <h2 class="text-xl font-bold text-white tracking-tight">Endpoints de Produtos</h2>
                <span class="inline-flex items-center justify-center bg-[#1e293b] text-slate-400 font-semibold px-2 py-0.5 rounded-full text-xs ml-2">
                    ${totalProducts}
                </span>
            </div>
        `;
        container.appendChild(header);

        const productsToShow = isExpanded ? productsList : productsList.slice(0, INITIAL_COUNT);

        productsToShow.forEach(product => {
            const card = document.createElement('div');
            card.className = 'bg-[#131b2e]/85 border border-[#242f4c] rounded-2xl p-5 shadow-xl transition-all duration-300 hover:border-indigo-500/30 flex flex-col justify-between group cursor-pointer hover:shadow-indigo-500/5';
            
            card.innerHTML = `
                <div>
                    <div class="flex items-center justify-between mb-3">
                        <span class="text-[10px] text-slate-500 font-medium font-mono bg-slate-800/50 px-2 py-0.5 rounded">GET /products/${product.id}</span>
                        <span class="text-[10px] text-indigo-400 uppercase font-semibold tracking-wider bg-indigo-500/10 border border-indigo-500/20 px-2 py-0.5 rounded-full">${product.category}</span>
                    </div>
                    <h3 class="text-white font-semibold text-base tracking-wide line-clamp-1 mt-2 group-hover:text-indigo-300 transition-colors">${product.title}</h3>
                    <p class="text-slate-400 text-xs font-light mt-2 line-clamp-2 leading-relaxed">${product.description}</p>
                </div>
                <div class="flex items-center justify-between mt-5 pt-4 border-t border-slate-800/40">
                    <span class="text-indigo-400 font-bold text-sm">$${product.price}</span>
                    <span class="text-[11px] font-semibold text-indigo-400 opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1">
                        Detalhes
                        <svg class="w-3 h-3 group-hover:translate-x-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7" />
                        </svg>
                    </span>
                </div>
            `;
            container.appendChild(card);
        });

        if (hasMore) {
            const btnContainer = document.createElement('div');
            btnContainer.className = 'col-span-1 sm:col-span-2 lg:col-span-3 flex justify-center mt-6 mb-2';
            
            const btnVerMais = document.createElement('button');
            btnVerMais.className = 'px-6 py-2.5 rounded-xl text-sm font-semibold text-slate-300 bg-slate-800/50 hover:bg-slate-700/80 border border-slate-700/50 hover:border-slate-600 hover:text-white transition-all flex items-center gap-2 group shadow-sm';
            
            if (isExpanded) {
                btnVerMais.innerHTML = `
                    Ocultar produtos
                    <svg class="w-4 h-4 rotate-180 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                `;
            } else {
                btnVerMais.innerHTML = `
                    Ver mais ${totalProducts - INITIAL_COUNT} produtos
                    <svg class="w-4 h-4 group-hover:translate-y-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                `;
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
    card.className = 'w-full bg-[#131b2e] border border-indigo-500/30 rounded-2xl p-6 shadow-xl relative overflow-hidden group';
    
    card.innerHTML = `
        <div class="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-indigo-500/40 to-transparent"></div>
        <div class="flex justify-between items-start gap-4">
            <div>
                <span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 mb-3 uppercase tracking-wider">
                    Produto em Destaque (ID: ${product.id})
                </span>
                <h2 class="text-white font-bold text-xl tracking-tight">${product.title}</h2>
                <p class="text-slate-400 text-sm font-light mt-2 leading-relaxed">${product.description}</p>
            </div>
        </div>
        <div class="flex items-center justify-between mt-6 pt-4 border-t border-slate-800/60">
            <span class="text-emerald-400 font-bold text-lg">$${product.price}</span>
            <span class="text-xs text-slate-500 font-medium">Estoque: ${product.stock} un.</span>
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
});
