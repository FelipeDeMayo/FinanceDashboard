import * as TransactionModel from '../models/TransactionModel.js';
import * as CategoryModel from '../models/CategoryModel.js';

const parseId = (value, field) => {
    const n = parseInt(value, 10);
    if (!Number.isFinite(n)) {
        throw new Error(`${field} inválido ou ausente`);
    }
    return n;
};

export const createTransaction = async (req, res) => {
    try {
        const { amount, type, date, description } = req.body;
        const user_id = parseId(req.body.user_id, 'user_id');
        const category_id = parseId(req.body.category_id, 'category_id');

        if (type !== 'income' && type !== 'expense') {
            return res.status(400).json({ error: "type deve ser 'income' ou 'expense'" });
        }

        const amountNum = typeof amount === 'string' ? parseFloat(amount.replace(',', '.')) : Number(amount);
        if (!Number.isFinite(amountNum) || amountNum <= 0) {
            return res.status(400).json({ error: 'amount deve ser um número positivo' });
        }

        if (!date) {
            return res.status(400).json({ error: 'date é obrigatório' });
        }

        const categoryType = await CategoryModel.getTypeForUser(category_id, user_id);
        if (!categoryType) {
            return res.status(400).json({
                error: 'Categoria não encontrada para este usuário',
            });
        }
        if (categoryType !== type) {
            return res.status(400).json({
                error: 'O tipo da categoria deve ser o mesmo da transação (entrada ou saída)',
            });
        }

        const transaction = await TransactionModel.create(
            user_id,
            category_id,
            amountNum,
            type,
            date,
            description ?? ''
        );
        res.status(201).json(transaction);
    } catch (err) {
        const msg = err.message || '';
        if (msg.includes('inválido') || msg.includes('ausente')) {
            return res.status(400).json({ error: msg });
        }
        res.status(500).json({ error: err.message });
    }
};

export const getHistory = async (req, res) => {
    try {
        const user_id = parseId(req.params.user_id, 'user_id');
        const month = parseInt(req.query.month, 10);
        const year = parseInt(req.query.year, 10);
        if (!Number.isFinite(month) || !Number.isFinite(year)) {
            return res.status(400).json({ error: 'month e year são obrigatórios e devem ser numéricos' });
        }
        const transactions = await TransactionModel.findAllByMonth(user_id, month, year);
        res.json(transactions);
    } catch (err) {
        const msg = err.message || '';
        if (msg.includes('inválido') || msg.includes('ausente')) {
            return res.status(400).json({ error: msg });
        }
        res.status(500).json({ error: err.message });
    }
};

export const deleteTransaction = async (req, res) => {
    try {
        const { id } = req.params;
        const deleted = await TransactionModel.deleteById(id);
        
        if (!deleted) {
            return res.status(404).json({ error: "Transaction not found" });
        }
        
        res.json({ message: "Transaction deleted successfully" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

export const updateTransaction = async (req, res) => {
    try {
        const id = parseId(req.params.id, 'id');
        const { type, date, description } = req.body;
        const user_id = parseId(req.body.user_id, 'user_id');
        const category_id = parseId(req.body.category_id, 'category_id');
        const amountNum =
            typeof req.body.amount === 'string'
                ? parseFloat(req.body.amount.replace(',', '.'))
                : Number(req.body.amount);

        if (type !== 'income' && type !== 'expense') {
            return res.status(400).json({ error: "type deve ser 'income' ou 'expense'" });
        }
        if (!Number.isFinite(amountNum) || amountNum <= 0) {
            return res.status(400).json({ error: 'amount deve ser um número positivo' });
        }

        if (!date) {
            return res.status(400).json({ error: 'date é obrigatório' });
        }

        const categoryType = await CategoryModel.getTypeForUser(category_id, user_id);
        if (!categoryType) {
            return res.status(400).json({
                error: 'Categoria não encontrada para este usuário',
            });
        }
        if (categoryType !== type) {
            return res.status(400).json({
                error: 'O tipo da categoria deve ser o mesmo da transação (entrada ou saída)',
            });
        }

        const updated = await TransactionModel.update(
            id,
            user_id,
            category_id,
            amountNum,
            type,
            date,
            description ?? ''
        );

        if (!updated) {
            return res.status(404).json({ error: "Transaction not found or unauthorized" });
        }

        res.json(updated);
    } catch (err) {
        const msg = err.message || '';
        if (msg.includes('inválido') || msg.includes('ausente')) {
            return res.status(400).json({ error: msg });
        }
        res.status(500).json({ error: err.message });
    }
};