export async function fetchTodoListAPI() {
    try {
        const response = await fetch('https://dummyjson.com/todos');
        const data = await response.json();
        
        renderAPI(data.todos);
    } catch (error) {
        console.log(error);
    }
}


// Essa função basicamente renderiza todos os cards da api da to do list, que chegam através da função de fetchAPI
function renderAPI(todosList){
    const container = document.getElementById('todo-container');
    if (!container) return;

    let isExpanded = false;
    const INITIAL_COUNT = 6;
    const totalTasks = todosList.length;
    const hasMore = totalTasks > INITIAL_COUNT;

    const renderGrid = () => {
        container.innerHTML = '';

        // Cabeçalho da Seção de Tasks (CLI Style)
        const header = document.createElement('div');
        header.className = 'col-span-1 md:col-span-2 lg:col-span-3 flex items-center justify-between mb-4 text-xs';
        header.innerHTML = `
            <div class="flex items-center gap-2 text-zinc-500">
                <span class="text-[#d97757]">--</span>
                <span>encontrados [${totalTasks}] registros</span>
            </div>
        `;
        container.appendChild(header);

        const tasksToShow = isExpanded ? todosList : todosList.slice(0, INITIAL_COUNT);

        tasksToShow.forEach(item => {
            const card = document.createElement('div');
            card.className = 'bg-[#2f2d2a] border border-[#3a3834] rounded-xl p-4 hover:border-[#d97757]/50 transition-colors flex flex-col justify-between group cursor-pointer';

            const statusColor = item.completed ? 'text-zinc-500' : 'text-[#d97757]';
            const statusText = item.completed ? '[CONCLUÍDO]' : '[PENDENTE]';
            const textClass = item.completed ? 'line-through text-zinc-600' : 'text-zinc-200';

            card.innerHTML = `
                <div>
                    <div class="flex items-center justify-between mb-3 text-xs font-mono">
                        <span class="${statusColor}">${statusText}</span>
                        <span class="text-zinc-600">ID:${item.id}</span>
                    </div>
                    <h3 class="text-sm leading-relaxed ${textClass} group-hover:text-zinc-100 transition-colors">> ${item.todo}</h3>
                </div>
                <div class="flex items-center justify-between mt-4 pt-4 border-t border-zinc-800/50 text-xs text-zinc-500 font-mono">
                    <span>USR:${item.userId}</span>
                    <span class="opacity-0 group-hover:opacity-100 transition-opacity text-zinc-400">./detalhes</span>
                </div>
            `;
            container.appendChild(card);
        });

        if (hasMore) {
            const btnContainer = document.createElement('div');
            btnContainer.className = 'col-span-1 md:col-span-2 lg:col-span-3 flex justify-start mt-4';
            
            const btnVerMais = document.createElement('button');
            btnVerMais.className = 'text-xs text-[#d97757] hover:text-white transition-colors border-b border-transparent hover:border-[#d97757] pb-0.5 cursor-pointer';
            
            if (isExpanded) {
                btnVerMais.innerHTML = `> recolher_registros`;
            } else {
                btnVerMais.innerHTML = `> mostrar_mais_registros (${totalTasks - INITIAL_COUNT})`;
            }

            btnVerMais.addEventListener('click', () => {
                isExpanded = !isExpanded;
                renderGrid();
            });

            btnContainer.appendChild(btnVerMais);
            container.appendChild(btnContainer);
        }
    };

    renderGrid();
}

// Renderiza uma única tarefa específica
function renderTodoByIdAPI(todo) {
    const container = document.getElementById('todo-container');
    if (!container) return;
    container.innerHTML = '';

    const card = document.createElement('div');
    card.className = 'w-full bg-[#2f2d2a] border border-[#d97757] rounded-xl p-4 flex flex-col justify-between group cursor-pointer';
    
    const statusColor = todo.completed ? 'text-zinc-500' : 'text-[#d97757]';
    const statusText = todo.completed ? '[DONE]' : '[PENDING]';
    const textClass = todo.completed ? 'line-through text-zinc-600' : 'text-zinc-200';

    card.innerHTML = `
        <div>
            <div class="flex items-center justify-between mb-3 text-xs font-mono">
                <span class="${statusColor}">${statusText}</span>
                <span class="text-[#d97757]">ID:${todo.id}</span>
            </div>
            <h3 class="text-sm leading-relaxed ${textClass} group-hover:text-zinc-100 transition-colors">> ${todo.todo}</h3>
        </div>
        <div class="flex items-center justify-between mt-4 pt-4 border-t border-zinc-800/50 text-xs text-zinc-500 font-mono">
            <span>USR:${todo.userId}</span>
            <span class="text-zinc-400">./view_details</span>
        </div>
    `;

    container.appendChild(card);
}

// Função para buscar na lista de tarefas por ID
export async function fetchTodoByIdAPI(id) {
    // Se nenhum id for fornecido, não faz a requisição para evitar erro 404
    if (!id) return;

    try {
        const response = await fetch(`https://dummyjson.com/todos/${id}`);   
        const data = await response.json();

        // Passamos o objeto do produto recebido diretamente
        renderTodoByIdAPI(data);
    } catch (error) {
        console.error(`Erro ao buscar tarefa ${id}:`, error);
    }
}

// Função para buscar na lista de tarefas por nome
export async function searchTodoByNameAPI(name) {
    if(!name) return;

    try{
        const response = await fetch(`https://dummyjson.com/todos/search?q=${name}`);
        const data = await response.json();
        
        renderAPI(data.todos);
    }catch(error){
        console.error(`Erro ao buscar tarefa ${name}:`, error);
    }
}

// Função para buscar na lista de tarefas
export function searchTodo(todo){
    // só o tratamento de erro pra caso seja espaço vazio
    if (!todo || todo.trim() === '') {
        fetchTodoListAPI();
        return;
    }

    const container = document.getElementById('todo-container');
    if(!container) return;
    container.innerHTML = '';
    
    if(!isNaN(todo)){
        fetchTodoByIdAPI(todo);
    }else{
        searchTodoByNameAPI(todo);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('todo-search-input');
    const searchBtn = document.getElementById('todo-search-btn');
    
    if (searchInput) {
        let debounceTimer;

        // Ouve cada letra digitada no input
        searchInput.addEventListener('input', () => {
            // Cancela a busca agendada anteriormente
            clearTimeout(debounceTimer);

            // Agenda uma nova busca para daqui a 500ms (meio segundo)
            debounceTimer = setTimeout(() => {
                searchTodo(searchInput.value);
            }, 500); // 500 milissegundos
        });
    }

    if (searchBtn && searchInput) {
        searchBtn.addEventListener('click', () => {
            searchTodo(searchInput.value);
        });
    }
});

