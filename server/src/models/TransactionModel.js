import pool from '../config/db.js';

export const create = async (userId, categoryId, amount, type, date, description) => {
    const result = await pool.query(
        'INSERT INTO transactions (user_id, category_id, amount, type, date, description) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *',
        [userId, categoryId, amount, type, date, description]
    );
    return result.rows[0];
};

export const findAllByMonth = async (userId, month, year) => {
    const result = await pool.query(`
        SELECT 
            t.id, 
            t.description, 
            t.amount, 
            t.type, 
            t.date,
            c.name as category_name, 
            c.hex_color as category_color,
            t.category_id 
        FROM transactions t
        JOIN categories c ON t.category_id = c.id
        WHERE t.user_id = $1 
        AND EXTRACT(MONTH FROM t.date) = $2 
        AND EXTRACT(YEAR FROM t.date) = $3
        ORDER BY t.date DESC
    `, [userId, month, year]);
    return result.rows;
};

export const deleteById = async (id) => {
    const result = await pool.query(
        'DELETE FROM transactions WHERE id = $1 RETURNING *',
        [id]
    );
    return result.rows[0];
};

export const update = async (id, userId, categoryId, amount, type, date, description) => {
    const result = await pool.query(
        `UPDATE transactions 
         SET category_id = $1, amount = $2, type = $3, date = $4, description = $5
         WHERE id = $6 AND user_id = $7
         RETURNING *`,
        [categoryId, amount, type, date, description, id, userId]
    );
    return result.rows[0];
};