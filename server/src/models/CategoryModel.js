import pool from '../config/db.js';

export const create = async (user_id, name, type, hex_color) => {
    const result = await pool.query(
        'INSERT INTO categories (user_id, name, type, hex_color) VALUES ($1, $2, $3, $4) RETURNING *',
        [user_id, name, type, hex_color]
    );
    return result.rows[0];
};

export const findByUserId = async (user_id) => {
    const result = await pool.query(
        'SELECT * FROM categories WHERE user_id = $1 AND is_archived = FALSE ORDER BY name ASC',
        [user_id]
    );
    return result.rows;
};

export const updateForUser = async (id, user_id, name, type, hex_color) => {
    const result = await pool.query(
        'UPDATE categories SET name = $1, type = $2, hex_color = $3 WHERE id = $4 AND user_id = $5 RETURNING *',
        [name, type, hex_color, id, user_id]
    );
    return result.rows[0];
};

export const deleteForUser = async (id, user_id) => {
    const result = await pool.query(
        'UPDATE categories SET is_archived = TRUE WHERE id = $1 AND user_id = $2 RETURNING *',
        [id, user_id]
    );
    return result.rows[0];
};