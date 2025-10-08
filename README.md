# Econtas - Gerenciador de Contas (simples)

Backend: TypeScript + lowdb (arquivo JSON)

Como rodar

- Instalar dependências (na pasta backend):
  npm install
- Iniciar servidor (desenvolvimento):
  npm run dev

API principais

- GET /contas -> lista contas
- POST /contas { descricao, valor_default, vencimento } -> cria conta
- PUT /contas/:id -> atualiza conta
- DELETE /contas/:id -> remove conta

- GET /lancamentos/:mes -> lista lançamentos do mês (formato YYYY-MM)
- POST /lancamentos { mes, conta_id, valor_pago, data_pagamento } -> cria lançamento
- GET /lancamentos/resumo?mes=YYYY-MM ou ?ano=YYYY -> resumo

Frontend

Arquivos estáticos em `frontend/` (contas.html, lancamentos.html, dashboard.html). Eles usam Bulma e Chart.js via CDN e consomem a API no backend em [http://localhost:3000](http://localhost:3000)
