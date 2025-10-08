import { Router } from 'express';
import db from '../db.js';
const router = Router();
router.get('/', async (_, res) => {
    await db.read();
    res.json(db.data?.contas || []);
});
router.post('/', async (req, res) => {
    await db.read();
    const novaConta = { id: Date.now(), ...req.body };
    db.data.contas.push(novaConta);
    await db.write();
    res.json(novaConta);
});
router.put('/:id', async (req, res) => {
    const id = Number(req.params.id);
    await db.read();
    const idx = db.data.contas.findIndex(c => c.id === id);
    if (idx === -1)
        return res.status(404).json({ error: 'Conta não encontrada' });
    const updated = { ...db.data.contas[idx], ...req.body };
    db.data.contas[idx] = updated;
    await db.write();
    res.json(updated);
});
router.delete('/:id', async (req, res) => {
    const id = Number(req.params.id);
    await db.read();
    const before = db.data.contas.length;
    db.data.contas = db.data.contas.filter(c => c.id !== id);
    if (db.data.contas.length === before)
        return res.status(404).json({ error: 'Conta não encontrada' });
    await db.write();
    res.json({ success: true });
});
export default router;
