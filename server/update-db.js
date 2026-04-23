import pool from './src/config/db.js';

const updateDatabase = async () => {
    try {
        console.log("Iniciando atualização do banco de dados...");
        await pool.query(`
            ALTER TABLE categories 
            ADD COLUMN IF NOT EXISTS is_archived BOOLEAN DEFAULT FALSE;
        `);
        
        console.log("✅ Coluna 'is_archived' adicionada com sucesso na tabela categories!");
    } catch (err) {
        console.error("❌ Erro ao atualizar:", err.message);
    } finally {
        await pool.end();
    }
};

updateDatabase();