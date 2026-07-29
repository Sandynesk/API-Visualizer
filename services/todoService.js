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

        // Cabeçalho da Seção de Tasks
        const header = document.createElement('div');
        header.className = 'col-span-1 sm:col-span-2 lg:col-span-3 flex items-center justify-between mb-2 mt-2';
        header.innerHTML = `
            <div class="flex items-center gap-3">
                <div class="w-8 h-8 rounded-lg flex items-center justify-center bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 shadow-lg shadow-emerald-500/10">
                    <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                    </svg>
                </div>
                <h2 class="text-xl font-bold text-white tracking-tight">Endpoints de Tarefas</h2>
                <span class="inline-flex items-center justify-center bg-[#1e293b] text-slate-400 font-semibold px-2 py-0.5 rounded-full text-xs ml-2">
                    ${totalTasks}
                </span>
            </div>
        `;
        container.appendChild(header);

        const tasksToShow = isExpanded ? todosList : todosList.slice(0, INITIAL_COUNT);

        tasksToShow.forEach(item => {
            const card = document.createElement('div');
            card.className = 'bg-[#131b2e]/85 border border-[#242f4c] rounded-2xl p-5 shadow-xl transition-all duration-300 hover:border-emerald-500/30 hover:shadow-emerald-500/5 flex flex-col justify-between group cursor-pointer';

            const statusColor = item.completed 
                ? 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20' 
                : 'text-amber-400 bg-amber-400/10 border-amber-400/20';
            const statusText = item.completed ? 'Concluída' : 'Pendente';
            const textClass = item.completed ? 'line-through text-slate-500' : 'text-slate-100';

            card.innerHTML = `
                <div>
                    <div class="flex items-center justify-between mb-3">
                        <span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold border uppercase tracking-wider ${statusColor}">
                            ${statusText}
                        </span>
                        <span class="text-[10px] text-slate-500 font-medium font-mono bg-slate-800/50 px-2 py-0.5 rounded">GET /todos/${item.id}</span>
                    </div>
                    <h3 class="font-semibold text-base tracking-wide line-clamp-3 mt-3 ${textClass} group-hover:text-emerald-300 transition-colors">${item.todo}</h3>
                </div>
                <div class="flex items-center justify-between mt-5 pt-4 border-t border-slate-800/40">
                    <span class="text-[10px] text-slate-500 uppercase font-semibold tracking-wider flex items-center gap-1.5">
                        <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                        </svg>
                        User ID: ${item.userId}
                    </span>
                    <span class="text-[11px] font-semibold text-emerald-500 opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1">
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
                    Ocultar tarefas
                    <svg class="w-4 h-4 rotate-180 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                `;
            } else {
                btnVerMais.innerHTML = `
                    Ver mais ${totalTasks - INITIAL_COUNT} tarefas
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
    };

    renderGrid();
}
