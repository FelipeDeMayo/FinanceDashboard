import pool from '../config/db.js';

export const getBalance = async (userId, month, year) => {
    // Busca soma de entradas e saídas do mês
    const result = await pool.query(`
        SELECT 
            SUM(CASE WHEN type = 'income' THEN amount ELSE 0 END) as total_income,
            SUM(CASE WHEN type = 'expense' THEN amount ELSE 0 END) as total_expense
        FROM transactions 
        WHERE user_id = $1 
        AND EXTRACT(MONTH FROM date) = $2 
        AND EXTRACT(YEAR FROM date) = $3
    `, [userId, month, year]);
    
    const { total_income, total_expense } = result.rows[0];
    
    return {
        total_income: Number(total_income) || 0,
        total_expense: Number(total_expense) || 0,
        balance: (Number(total_income) || 0) - (Number(total_expense) || 0)
    };
};

export const getExpensesByCategory = async (userId, month, year) => {
    // Agrupa despesas por categoria para o gráfico
    const result = await pool.query(`
        SELECT 
            c.name as name, 
            SUM(t.amount) as value, 
            c.hex_color as color
        FROM transactions t
        JOIN categories c ON t.category_id = c.id
        WHERE t.user_id = $1 
        AND t.type = 'expense'
        AND EXTRACT(MONTH FROM t.date) = $2 
        AND EXTRACT(YEAR FROM t.date) = $3
        GROUP BY c.name, c.hex_color
    `, [userId, month, year]);

    return result.rows;
};