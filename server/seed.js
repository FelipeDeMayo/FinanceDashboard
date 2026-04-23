import pool from './src/config/db.js';

const seedCategories = [
    [1, 'Salário', 'income', '#16a34a'],
    [1, 'Freelance', 'income', '#22c55e'],
    [1, 'Moradia', 'expense', '#dc2626'],
    [1, 'Alimentação', 'expense', '#ea580c'],
    [1, 'Transporte', 'expense', '#7c3aed'],
];

const seed = async () => {
    try {
        await pool.query(`
            INSERT INTO users (id, name, email) VALUES (1, 'Admin', 'admin@email.com')
            ON CONFLICT (id) DO NOTHING;
        `);

        for (const [userId, name, type, hexColor] of seedCategories) {
            await pool.query(
                `INSERT INTO categories (user_id, name, type, hex_color)
                 SELECT $1, $2, $3, $4
                 WHERE NOT EXISTS (
                   SELECT 1 FROM categories WHERE user_id = $1 AND name = $2
                 )`,
                [userId, name, type, hexColor]
            );
        }

        console.log('✅ Usuário e categorias de exemplo prontos (novas linhas só se faltavam).');
    } catch (error) {
        console.error('Erro no seed:', error);
    } finally {
        await pool.end();
    }
};

seed();
