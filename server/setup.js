import pool from './src/config/db.js';

const createTables = async () => {
    try {
        await pool.query(`
            CREATE TABLE IF NOT EXISTS users (
                id SERIAL PRIMARY KEY,
                name VARCHAR(255) NOT NULL,
                email VARCHAR(255) UNIQUE NOT NULL,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            );

            CREATE TABLE IF NOT EXISTS categories (
                id SERIAL PRIMARY KEY,
                user_id INT REFERENCES users(id),
                name VARCHAR(50) NOT NULL,
                type VARCHAR(10) CHECK (type IN ('income', 'expense')),
                hex_color VARCHAR(7),
                is_archived BOOLEAN DEFAULT FALSE
            );

            CREATE TABLE IF NOT EXISTS transactions (
                id SERIAL PRIMARY KEY,
                user_id INT REFERENCES users(id),
                category_id INT REFERENCES categories(id),
                amount DECIMAL(10, 2) NOT NULL,
                type VARCHAR(10) CHECK (type IN ('income', 'expense')),
                date DATE NOT NULL,
                description VARCHAR(255),
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            );
        `);
        console.log("✅ Tabelas criadas com sucesso!");
    } catch (err) {
        console.error("❌ Erro ao criar tabelas:", err);
    } finally {
        await pool.end();
    }
};

createTables();