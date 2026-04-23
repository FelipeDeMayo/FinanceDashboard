import { useState, useEffect } from 'react';
import api from '../../services/api';
import { 
    Container, Table, ActionButton, HeaderContainer, 
    Controls, SearchInput, SelectFilter, ExportButton, 
    EmptyStateContainer, EmptyStateIcon 
} from './styles';
import { Edit2, Trash2 } from 'lucide-react'

const TransactionList = ({ userId, month, year, updateTrigger, onDeleteSuccess, onEditClick }) => {
    const [transactions, setTransactions] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [filterType, setFilterType] = useState('all');

    useEffect(() => {
        if (!month || !year) return;

        const fetchTransactions = async () => {
            try {
                const response = await api.get(`/transactions/${userId}?month=${month}&year=${year}`);
                setTransactions(response.data);
            } catch (error) {
                console.error("Erro ao buscar transações", error);
            }
        };

        fetchTransactions();
    }, [userId, updateTrigger, month, year]);

    const handleDelete = async (id) => {
        if (confirm('Tem certeza que deseja excluir esta transação?')) {
            try {
                await api.delete(`/transactions/${id}`);
                if (onDeleteSuccess) onDeleteSuccess();
            } catch (error) {
                console.error("Erro ao excluir:", error);
                alert("Erro ao excluir.");
            }
        }
    };

    const filteredTransactions = transactions.filter(t => {
        const matchesSearch = t.description.toLowerCase().includes(searchTerm.toLowerCase()) || 
                              t.category_name.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesType = filterType === 'all' || t.type === filterType;
        
        return matchesSearch && matchesType;
    });

    const handleExportCSV = () => {
        const headers = ['Data', 'Descrição', 'Categoria', 'Tipo', 'Valor (R$)'];

        const rows = filteredTransactions.map(t => [
            new Date(t.date).toLocaleDateString('pt-BR'),
            t.description,
            t.category_name,
            t.type === 'income' ? 'Entrada' : 'Saida',
            Number(t.amount).toFixed(2).replace('.', ',') 
        ]);

        const csvContent = [
            headers.join(';'),
            ...rows.map(e => e.join(';'))
        ].join('\n');
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.setAttribute("href", url);
        link.setAttribute("download", `extrato_${month}_${year}.csv`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <Container>
            <HeaderContainer>
                <h3>📜 Histórico Recente</h3>
                <Controls>
                    <SearchInput 
                        placeholder="🔍 Buscar transação..." 
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                    <SelectFilter value={filterType} onChange={(e) => setFilterType(e.target.value)}>
                        <option value="all">Todas as Movimentações</option>
                        <option value="income">Apenas Entradas</option>
                        <option value="expense">Apenas Saídas</option>
                    </SelectFilter>
                    
                    {transactions.length > 0 && (
                        <ExportButton onClick={handleExportCSV} title="Baixar relatório em Excel">
                            📥 Exportar CSV
                        </ExportButton>
                    )}
                </Controls>
            </HeaderContainer>

            {filteredTransactions.length > 0 ? (
                <Table>
                    <thead>
                        <tr>
                            <th>Data</th>
                            <th>Descrição</th>
                            <th>Categoria</th>
                            <th style={{ textAlign: 'right' }}>Valor</th>
                            <th style={{ textAlign: 'center' }}>Ações</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredTransactions.map(t => (
                            <tr key={t.id}>
                                <td>{new Date(t.date).toLocaleDateString('pt-BR')}</td>
                                
                                <td>{t.description}</td>
                                
                                <td>
                                    <span style={{ 
                                        backgroundColor: t.category_color, 
                                        color: '#fff', 
                                        padding: '4px 8px', 
                                        borderRadius: '12px',
                                        fontSize: '0.85rem',
                                        fontWeight: 'bold'
                                    }}>
                                        {t.category_name}
                                    </span>
                                </td>
                                <td style={{ textAlign: 'right', color: t.type === 'income' ? 'green' : 'red', fontWeight: 'bold' }}>
                                    {t.type === 'expense' ? '- ' : '+ '}
                                    R$ {Number(t.amount).toFixed(2)}
                                </td>
                                
                                {/* Coluna de Ações APENAS com os ícones novos */}
                                <td style={{ textAlign: 'center' }}>
                                    <ActionButton color="#007bff" onClick={() => onEditClick(t)} title="Editar transação">
                                        <Edit2 size={16} /> 
                                    </ActionButton>
                                    
                                    <ActionButton color="#dc3545" onClick={() => handleDelete(t.id)} title="Excluir transação">
                                        <Trash2 size={16} />
                                    </ActionButton>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </Table>
            ) : (

                <EmptyStateContainer>
                    <EmptyStateIcon>
                        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="#cbd5e1" strokeWidth="2"/>
                            <path d="M9 10C9 10 9.5 9 10.5 9C11.5 9 12 10 12 10" stroke="#cbd5e1" strokeWidth="2" strokeLinecap="round"/>
                            <path d="M15 10C15 10 14.5 9 13.5 9C12.5 9 12 10 12 10" stroke="#cbd5e1" strokeWidth="2" strokeLinecap="round"/>
                            <path d="M8.5 15C8.5 15 10 17 12 17C14 17 15.5 15 15.5 15" stroke="#cbd5e1" strokeWidth="2" strokeLinecap="round"/>
                        </svg>
                    </EmptyStateIcon>
                    <h4>Poxa, está tão vazio por aqui!</h4>
                    <p>Parece que você ainda não registrou nenhuma movimentação neste mês (ou para este filtro).</p>
                </EmptyStateContainer>
            )}
        </Container>
    );
};

export default TransactionList;