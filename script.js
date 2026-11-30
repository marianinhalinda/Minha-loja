1 // ==========================
2 // VARIÁVEIS GLOBAIS
3 // ==========================
4
5 // Referências aos elementos do DOM (serão atribuídas após o carregamento da página)
6 let productList;
7 let cartList;
8 let totalEl;
9
10 // Elementos do mini carrinho
11 let cartCount;
12 let miniList;
13 let miniTotal;
14
15 // Array que representa o estado atual do carrinho
16 let carrinho = [];
17
18
19 // ==========================
20 // DADOS DOS PRODUTOS
21 // ==========================
22
23 // Lista de produtos simulando um "banco de dados" local
24 const produtos = [
25 { id: 1, nome: "Smartphone", preco: 1500, imagem: "img/iphone.jpg" },
26 { id: 2, nome: "Camiseta", preco: 80, imagem: "img/camisa.jpg" },
27 { id: 3, nome: "Relógio", preco: 250, imagem: "img/relogio.jpg" }
28 ];
29
30
31 // ==========================
32 // RENDERIZAÇÃO DOS PRODUTOS
33 // ==========================
34
35 // Função responsável por exibir os produtos na tela
36 function renderizarProdutos() {
37
38 // Limpa o container antes de renderizar novamente
39 productList.innerHTML = "";
40
41 // Percorre o array de produtos
42 produtos.forEach(produto => {
43
44 // Cria um elemento HTML para o card
45 const card = document.createElement("div");
46 card.classList.add("product-card");
47
48 // Define o conteúdo do card
49 card.innerHTML = `
50 <img src="${produto.imagem}" alt="${produto.nome}">
51 <h3>${produto.nome}</h3>
52 <p>R$ ${produto.preco}</p>
53 <button>Adicionar ao carrinho</button>
54 `;
55
56 // Adiciona evento ao botão
57 card.querySelector("button").addEventListener("click", () => {
58 adicionarAoCarrinho(produto.id);
59 });
60
61 // Insere o card no DOM
62 productList.appendChild(card);
63 });
64 }
65
66
67 // ==========================
68 // ADICIONAR PRODUTO AO CARRINHO
69 // ==========================
70
71 // Recebe o ID do produto e adiciona ao carrinho
72 function adicionarAoCarrinho(id) {

73
74 // Busca o produto pelo ID
75 const produto = produtos.find(p => p.id === id);
76
77 // Adiciona ao array do carrinho
78 carrinho.push(produto);
79
80 // Atualiza sistema
81 salvarCarrinho();
82 }
83
84
85 // ==========================
86 // RENDERIZAÇÃO DO CARRINHO PRINCIPAL
87 // ==========================
88
89 // Exibe os itens no carrinho principal
90 function renderizarCarrinho() {
91
92 // Limpa lista antes de renderizar
93 cartList.innerHTML = "";
94
95 let total = 0;
96
97 // Percorre itens do carrinho
98 carrinho.forEach((item, index) => {
99
100 // Soma o valor total
101 total += item.preco;
102
103 // Cria elemento da lista
104 const li = document.createElement("li");
105
106 li.innerHTML = `
107 ${item.nome} - R$ ${item.preco}
108 <button>Remover</button>
109 `;
110
111 // Evento para remover item
112 li.querySelector("button").addEventListener("click", () => {
113 carrinho.splice(index, 1);
114 salvarCarrinho();
115 });
116
117 // Adiciona ao DOM
118 cartList.appendChild(li);
119 });
120
121 // Atualiza total
122 totalEl.textContent = `Total: R$ ${total}`;
123 }
124
125
126 // ==========================
127 // MINI CARRINHO
128 // ==========================
129
130 // Atualiza o mini carrinho (ícone no topo)
131 function atualizarMiniCarrinho() {
132
133 // Atualiza contador de itens
134 cartCount.textContent = carrinho.length;
135
136 // Limpa lista
137 miniList.innerHTML = "";
138
139 let total = 0;
140
141 // Percorre itens
142 carrinho.forEach(item => {
143
144 total += item.preco;

145
146 // Cria item da lista
147 const li = document.createElement("li");
148 li.textContent = `${item.nome} - R$ ${item.preco}`;
149
150 miniList.appendChild(li);
151 });
152
153 // Atualiza total
154 miniTotal.textContent = `Total: R$ ${total}`;
155 }
156
157
158 // ==========================
159 // FINALIZAR COMPRA
160 // ==========================
161
162 // Simula finalização de compra
163 function finalizarCompra() {
164
165 // Validação: carrinho vazio
166 if (carrinho.length === 0) {
167 mensagemCompra.textContent = "Seu carrinho está vazio!";
168 mensagemCompra.style.color = "red";
169 return;
170 }
171
172 // Mensagem de sucesso
173 mensagemCompra.textContent = "Compra realizada com sucesso!";
174 mensagemCompra.style.color = "green";
175
176 // Limpa carrinho
177 carrinho = [];
178
179 salvarCarrinho();
180 }
181
182
183 // ==========================
184 // PERSISTÊNCIA (LOCALSTORAGE)
185 // ==========================
186
187 // Salva o carrinho no navegador e atualiza interface
188 function salvarCarrinho() {
189
190 // Salva no localStorage
191 localStorage.setItem("carrinho", JSON.stringify(carrinho));
192
193 // Atualiza telas
194 renderizarCarrinho();
195 atualizarMiniCarrinho();
196 }
197
198
199 // ==========================
200 // INICIALIZAÇÃO DO SISTEMA
201 // ==========================
202
203 // Aguarda o carregamento completo do DOM
204 document.addEventListener("DOMContentLoaded", () => {
205
206 // Captura elementos do DOM
207 productList = document.getElementById("product-list");
208 cartList = document.getElementById("cart-list");
209 totalEl = document.getElementById("total");
210
211 cartCount = document.getElementById("cart-count");
212 miniList = document.getElementById("mini-cart-list");
213 miniTotal = document.getElementById("mini-total");
214
215 // Elementos do checkout
216 btnFinalizar = document.getElementById("finalizar-compra");

217 mensagemCompra = document.getElementById("mensagem-compra");
218
219 // Recupera dados salvos
220 carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];
221
222 // Renderização inicial
223 renderizarProdutos();
224 renderizarCarrinho();
225 atualizarMiniCarrinho();
226
227 // Evento do botão finalizar compra
228 btnFinalizar.addEventListener("click", finalizarCompra);
229 });