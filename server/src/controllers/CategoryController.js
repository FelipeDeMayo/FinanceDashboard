import * as CategoryModel from '../models/CategoryModel.js';

const parseId = (value, field) => {
    const n = parseInt(value, 10);
    if (!Number.isFinite(n)) {
        throw new Error(`${field} inválido ou ausente`);
    }
    return n;
};

export const createCategory = async (req, res) => {
    try {
        const { user_id, name, type, hex_color, color } = req.body;
        const hexColor = hex_color ?? color ?? null;
        const category = await CategoryModel.create(user_id, name, type, hexColor);
        res.status(201).json(category);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

export const getCategories = async (req, res) => {
    try {
        const user_id = parseId(req.params.user_id, 'user_id');
        const categories = await CategoryModel.findByUserId(user_id);
        res.json(categories);
    } catch (err) {
        const msg = err.message || '';
        if (msg.includes('inválido') || msg.includes('ausente')) {
            return res.status(400).json({ error: msg });
        }
        res.status(500).json({ error: err.message });
    }
};

export const updateCategory = async (req, res) => {
    try {
        const id = parseId(req.params.id, 'id');
        const user_id = parseId(req.body.user_id, 'user_id');
        const { name, type, hex_color, color } = req.body;
        const hexColor = hex_color ?? color ?? null;

        if (!name || typeof name !== 'string') {
            return res.status(400).json({ error: 'name é obrigatório' });
        }
        if (type !== 'income' && type !== 'expense') {
            return res.status(400).json({ error: "type deve ser 'income' ou 'expense'" });
        }

        const updated = await CategoryModel.updateForUser(id, user_id, name.trim(), type, hexColor);

        if (!updated) {
            return res.status(404).json({ error: 'Categoria não encontrada' });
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

export const deleteCategory = async (req, res) => {
    try {
        const id = parseId(req.params.id, 'id');
        const user_id = parseId(req.query.user_id, 'user_id');

        const deleted = await CategoryModel.deleteForUser(id, user_id);

        if (!deleted) {
            return res.status(404).json({ error: 'Categoria não encontrada' });
        }

        res.json({ message: 'Categoria excluída', id: deleted.id });
    } catch (err) {
        if (err.code === '23503') {
            return res.status(409).json({
                error: 'Existem transações usando esta categoria. Edite ou exclua essas transações antes.',
            });
        }
        const msg = err.message || '';
        if (msg.includes('inválido') || msg.includes('ausente')) {
            return res.status(400).json({ error: msg });
        }
        res.status(500).json({ error: err.message });
    }
};