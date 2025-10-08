import { Router } from 'express';
import db from '../db.js';
const router = Router();
router.get('/:mes', async (req, res) => {
    const { mes } = req.params;
    await db.read();
    const lancamentos = db.data.lancamentos.filter(l => l.mes === mes);
    res.json(lancamentos);
});
router.post('/', async (req, res) => {
    await db.read();
    const novo = { id: Date.now(), ...req.body };
    db.data.lancamentos.push(novo);
    await db.write();
    res.json(novo);
});
router.get('/', async (_, res) => {
    await db.read();
    res.json(db.data.lancamentos || []);
});
// resumo por ano ou por mes (query: ano=2025 ou mes=2025-08)
router.get('/resumo', async (req, res) => {
    const { ano, mes } = req.query;
    await db.read();
    const lancs = db.data.lancamentos;
    if (mes) {
        const filtered = lancs.filter(l => l.mes === mes);
        const total = filtered.reduce((s, l) => s + Number(l.valor_pago || 0), 0);
        return res.json({ mes, total, count: filtered.length });
    }
    if (ano) {
        const filtered = lancs.filter(l => l.mes && l.mes.startsWith(String(ano)));
        const total = filtered.reduce((s, l) => s + Number(l.valor_pago || 0), 0);
        return res.json({ ano, total, count: filtered.length });
    }
    // geral
    const total = lancs.reduce((s, l) => s + Number(l.valor_pago || 0), 0);
    return res.json({ total, count: lancs.length });
});
router.put('/:id', async (req, res) => {
    const id = Number(req.params.id);
    await db.read();
    const idx = db.data.lancamentos.findIndex(l => l.id === id);
    if (idx === -1)
        return res.status(404).json({ error: 'Lançamento não encontrado' });
    const updated = { ...db.data.lancamentos[idx], ...req.body };
    db.data.lancamentos[idx] = updated;
    await db.write();
    res.json(updated);
});
router.delete('/:id', async (req, res) => {
    const id = Number(req.params.id);
    await db.read();
    const before = db.data.lancamentos.length;
    db.data.lancamentos = db.data.lancamentos.filter(l => l.id !== id);
    if (db.data.lancamentos.length === before)
        return res.status(404).json({ error: 'Lançamento não encontrado' });
    await db.write();
    res.json({ success: true });
});
export default router;
