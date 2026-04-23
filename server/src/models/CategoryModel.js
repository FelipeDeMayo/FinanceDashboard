import pool from '../config/db.js';

export const create = async (userId, name, type, hexColor) => {
    const result = await pool.query(
        'INSERT INTO categories (user_id, name, type, hex_color) VALUES ($1, $2, $3, $4) RETURNING *',
        [userId, name, type, hexColor]
    );
    return result.rows[0];
};

export const findByUserId = async (userId) => {
    const result = await pool.query(
        'SELECT * FROM categories WHERE user_id = $1',
        [userId]
    );
    return result.rows;
};

/** Retorna 'income' | 'expense' ou null se não existir / outro usuário */
export const getTypeForUser = async (categoryId, userId) => {
    const result = await pool.query(
        'SELECT type FROM categories WHERE id = $1 AND user_id = $2',
        [categoryId, userId]
    );
    return result.rows[0]?.type ?? null;
};

export const updateForUser = async (id, userId, name, type, hexColor) => {
    const result = await pool.query(
        `UPDATE categories
         SET name = $1, type = $2, hex_color = $3
         WHERE id = $4 AND user_id = $5
         RETURNING *`,
        [name, type, hexColor, id, userId]
    );
    return result.rows[0];
};

export const deleteForUser = async (id, userId) => {
    const result = await pool.query(
        'DELETE FROM categories WHERE id = $1 AND user_id = $2 RETURNING *',
        [id, userId]
    );
    return result.rows[0];
};