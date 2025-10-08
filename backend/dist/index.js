import express from 'express';
import cors from 'cors';
import contasRoutes from './routes/contas.js';
import lancRoutes from './routes/lancamentos.js';
import { initDB } from './db.js';
const app = express();
app.use(cors());
app.use(express.json());
// Servir arquivos estáticos do frontend
import { join } from 'path';
const frontendPath = join(process.cwd(), '../frontend');
app.use(express.static(frontendPath));
// rota raiz -> index.html do frontend
app.get('/', (_, res) => res.sendFile(join(frontendPath, 'index.html')));
app.use('/contas', contasRoutes);
app.use('/lancamentos', lancRoutes);
(async () => {
    await initDB();
    app.listen(3000, () => console.log('🚀 Servidor rodando em http://localhost:3000'));
})();
