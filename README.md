<div align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&color=gradient&height=200&section=header&text=Laboratório%20de%20APIs&fontSize=60&animation=fadeIn&fontAlignY=38&desc=Estudo%20Avançado%20de%20Manipulação%20REST%20com%20JS%20Puro&descAlignY=51&descAlign=62" />
  
  <br>

  [![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](#)
  [![Fetch API](https://img.shields.io/badge/Fetch_API-00599C?style=for-the-badge&logo=html5&logoColor=white)](#)
  [![ES6 Modules](https://img.shields.io/badge/ES6_Modules-3178C6?style=for-the-badge&logo=javascript&logoColor=white)](#)
  [![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](#)

  <p align="center">
    Um projeto com foco acadêmico e prático para dominar a manipulação de dados externos, requisições HTTP e renderização dinâmica do DOM (sem uso de frameworks). O resultado visual deste laboratório é um dashboard funcional e um E-commerce inspirado na <b>Amazon</b>.
  </p>
</div>

<br>

## ✨ Foco do Estudo

<div align="center">
  <a href="https://readme-typing-svg.herokuapp.com">
    <img src="https://readme-typing-svg.herokuapp.com?font=Fira+Code&weight=500&size=20&duration=3000&pause=1000&color=F7931A&center=true&vCenter=true&width=700&lines=🧪+Consumo+e+Manipulação+Avançada+de+APIs;⚙️+Arquitetura+Modular+(ES6+Imports);🔄+Gerenciamento+de+Estado+com+Vanilla+JS;🚀+Renderização+Dinâmica+de+DOM" alt="Typing SVG" />
  </a>
</div>

---

## 🎯 Objetivos Técnicos Alcançados

Este projeto não é apenas uma interface bonita; por baixo dos panos, ele foi desenhado para consolidar conceitos essenciais de engenharia front-end:

### 1. Comunicação Assíncrona e APIs
- Utilização extensiva da **Fetch API** moderna.
- Tratamento correto de Promises com `async/await`.
- Gerenciamento de rotas e consumo de múltiplos endpoints do **[DummyJSON API](https://dummyjson.com/)** (Produtos, Carrinho e To-Do list).
- Tratamento de falhas de requisição e try/catch blocks.

### 2. Padrões de Arquitetura (Modular JS)
- O código é separado em **Services** (ex: `cartService.js`, `productService.js`), separando as regras de requisição da lógica de apresentação.
- Uso de escopos limpos e exportação de funções (ES6 Modules) para manter o código escalável.

### 3. Manipulação de DOM Dinâmica
- Geração de layouts complexos inteiramente em tempo de execução através de `innerHTML` e `document.createElement`.
- Delegação de Eventos (Event Delegation) no JavaScript para lidar com componentes renderizados dinamicamente.
- Gerenciamento de estado (Ex: recalcular totais do carrinho conforme produtos são adicionados ou excluídos).

---

## 🛍️ O Resultado Visual: Amazon Clone

Para colocar as APIs à prova, os dados consumidos ganham vida através de um E-commerce simulado, focado em UI/UX:

- **Listagem de Produtos:** Grid responsivo renderizado via API.
- **Página de Detalhes (Estilo Amazon):** Cross-selling ("Comprados juntos"), galerias de imagens e simulação de frete dinâmico.
- **Carrinho de Compras Funcional:** Adição de itens (com multiplicadores), remoção individual e cálculo em tempo real de descontos e subtotais.

---

## 💻 Estrutura de Diretórios

```text
📦 API-Visualizer
 ┣ 📂 services/
 ┃ ┣ 📜 cartService.js      # Lógica de estado e consumo do endpoint de Carrinhos
 ┃ ┣ 📜 productService.js   # Regras de negócio e renderização de Produtos
 ┃ ┗ 📜 todoService.js      # Integração com as Tarefas do Dashboard
 ┣ 📂 view/
 ┃ ┣ 📜 ecommerce.html      # Página de listagem principal (A Vitrine)
 ┃ ┗ 📜 product-detail.html # Detalhes dinâmicos capturando ID via URL params
 ┣ 📜 script.js             # Entrypoint global que inicializa as chamadas
 ┗ 📜 index.html            # Dashboard inicial agregador
```

---

## ⚙️ Como executar localmente

1. Clone o repositório:
   ```bash
   git clone https://github.com/Sandynesk/API-Visualizer.git
   ```
2. Abra no VS Code ou seu editor de preferência.
3. Como o projeto adota arquitetura modular rígida (`<script type="module">`), ele **exige a execução em um servidor local** por questões de segurança do navegador (CORS).
4. Utilize a extensão **Live Server** e abra através do arquivo raiz `index.html`.

---

<div align="center">
  Laboratório prático construído com ☕ e código puro por <b>Sandynesk</b>. <br><br>
  <img src="https://capsule-render.vercel.app/api?type=waving&color=gradient&height=100&section=footer" />
</div>
