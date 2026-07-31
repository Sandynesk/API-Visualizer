<div align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&color=gradient&height=200&section=header&text=API%20Visualizer&fontSize=70&animation=fadeIn&fontAlignY=38&desc=Um%20Clone%20da%20Amazon%20%2B%20Dashboard%20Dinâmico&descAlignY=51&descAlign=62" />
  
  <br>

  [![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](#)
  [![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](#)
  [![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](#)
  [![DummyJSON API](https://img.shields.io/badge/DummyJSON-API-blue?style=for-the-badge)](#)

  <p align="center">
    Um projeto prático e moderno focado no consumo de APIs REST, manipulação avançada de DOM e design de interfaces. O grande destaque é o E-commerce, totalmente inspirado no visual da <b>Amazon</b>.
  </p>
</div>

<br>

## ✨ Destaques do Projeto

<div align="center">
  <a href="https://readme-typing-svg.herokuapp.com">
    <img src="https://readme-typing-svg.herokuapp.com?font=Fira+Code&weight=500&size=20&duration=3000&pause=1000&color=F7931A&center=true&vCenter=true&width=600&lines=🛒+E-commerce+funcional+(Clone+da+Amazon);📦+Gestão+de+Carrinho+em+tempo+real;📋+Dashboard+com+To-Do+List;🚀+Consumo+da+API+do+DummyJSON" alt="Typing SVG" />
  </a>
</div>

---

## 🚀 Funcionalidades

### 🛍️ E-Commerce (Clone Amazon)
- **Catálogo de Produtos:** Listagem dinâmica consumindo a API de produtos.
- **Página de Detalhes:** Layout fiel à Amazon, com "Comprados Juntos", avaliações, seleção de quantidade e cálculo de descontos.
- **Carrinho Interativo:**
  - Adicionar itens dinamicamente (com controle de quantidades).
  - Remover itens específicos.
  - Esvaziar carrinho inteiro com atualização instantânea do subtotal.

### 📋 Dashboard
- Resumo de métricas principais.
- Integração com a API de To-Do list, demonstrando consumo de dados estruturados.

---

## 💻 Tecnologias e Arquitetura

O projeto foi construído utilizando tecnologias web puras (Vanilla), provando que não é preciso um framework complexo para criar interfaces profissionais:

- **Linguagem Base:** HTML5 e JavaScript Moderno (ES6+)
- **Estilização:** Tailwind CSS (via CDN para produtividade extrema)
- **Back-end/Dados:** [DummyJSON API](https://dummyjson.com/) (Mock REST API gratuita)
- **Estrutura de Pastas (Modular):**
  - `/services`: Lógica de consumo de API e estado separado da interface (`cartService.js`, `productService.js`, `todoService.js`).
  - `/view`: Páginas renderizadas da interface (`ecommerce.html`, `product-detail.html`).
  - Raiz: Entrypoints principais (`script.js`, `index.html`).

---

## 📸 Espiadinha na UI

<div align="center">
  <table>
    <tr>
      <td align="center"><b>Catálogo de Produtos</b></td>
      <td align="center"><b>Página de Detalhes</b></td>
    </tr>
    <tr>
      <td><img src="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?q=80&w=600&auto=format&fit=crop" width="400" alt="Mock Catálogo"></td>
      <td><img src="https://images.unsplash.com/photo-1607082349566-187342175e2f?q=80&w=600&auto=format&fit=crop" width="400" alt="Mock Carrinho"></td>
    </tr>
  </table>
  <br>
  <i>(A interface utiliza componentes com o mesmo Color Scheme da Amazon original!)</i>
</div>

---

## ⚙️ Como rodar o projeto localmente

1. Clone o repositório:
   ```bash
   git clone https://github.com/Sandynesk/API-Visualizer.git
   ```
2. Abra a pasta do projeto no VS Code:
   ```bash
   cd API-Visualizer
   ```
3. O projeto utiliza `import / export` nativo do JavaScript (ES Modules). Para evitar erros de CORS ao abrir direto no navegador (protocolo `file://`), utilize uma extensão como o **Live Server**.
4. Inicie o Live Server e abra o arquivo `index.html`.

---

## 💡 Próximos Passos (To-Do)

- [ ] Implementar persistência de carrinho com `localStorage`.
- [ ] Adicionar barra de pesquisa funcional.
- [ ] Adicionar modal real de Checkout / Finalização de compra.
- [ ] Responsividade aprimorada para Mobile em 100% das telas.

---

<div align="center">
  Feito com ☕ e código puro por <b>Sandynesk</b>! <br><br>
  <img src="https://capsule-render.vercel.app/api?type=waving&color=gradient&height=100&section=footer" />
</div>
