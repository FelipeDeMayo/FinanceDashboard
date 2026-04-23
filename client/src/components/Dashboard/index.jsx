import { useEffect, useState } from 'react';
import { TrendingUp, TrendingDown, Wallet, BarChart2 } from 'lucide-react'; 
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import api from '../../services/api';
import { Container, Header, CardsContainer, Card, ChartContainer, IconWrapper } from './styles';

const Dashboard = ({ userId, month, year }) => {
    const [summary, setSummary] = useState({ income: 0, expense: 0, balance: 0 });
    const [chartData, setChartData] = useState([]);

    useEffect(() => {
        if (!month || !year) return;
        
        api.get(`/dashboard/summary/${userId}?month=${month}&year=${year}`)
           .then(res => {
               const data = res.data;
               const totalIncome = Number(data.income || data.total_income || 0);
               const totalExpense = Number(data.expense || data.total_expense || 0);

               setSummary({
                   income: totalIncome,
                   expense: totalExpense,
                   balance: Number(data.balance || data.total_balance || 0)
               });

               setChartData([
                   { name: 'Entradas', valor: totalIncome, color: '#28a745' }, 
                   { name: 'Saídas', valor: totalExpense, color: '#dc3545' }  
               ]);
           })
           .catch(err => console.error("Erro no resumo:", err));

    }, [userId, month, year]);

    return (
        <Container>
            <Header>
                <h2><BarChart2 size={22} strokeWidth={2} aria-hidden />Visão Geral</h2>
            </Header>

            <CardsContainer>
                <Card>
                    <IconWrapper color="#dcfce7">
                        <TrendingUp color="#16a34a" size={20} /> 
                    </IconWrapper>
                    <div>
                        <span>Entradas</span>
                        <strong style={{ color: 'green' }}>R$ {summary.income.toFixed(2)}</strong>
                    </div>
                </Card>
                
                <Card>
                    <IconWrapper color="#fee2e2"> 
                        <TrendingDown color="#dc2626" size={20} />
                    </IconWrapper>
                    <div>
                        <span>Saídas</span>
                        <strong style={{ color: 'red' }}>R$ {summary.expense.toFixed(2)}</strong>
                    </div>
                </Card>
                
                <Card>
                    <IconWrapper color="#e0f2fe"> 
                        <Wallet color="#0284c7" size={20} />
                    </IconWrapper>
                    <div>
                        <span>Saldo</span>
                        <strong style={{ color: summary.balance >= 0 ? 'green' : 'red' }}>
                            R$ {summary.balance.toFixed(2)}
                        </strong>
                    </div>
                </Card>
            </CardsContainer>
            <ChartContainer>
                {summary.income > 0 || summary.expense > 0 ? (
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart
                            data={chartData}
                            margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                        >
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="name" />
                            <YAxis />
                            <Tooltip formatter={(value) => `R$ ${Number(value).toFixed(2)}`} />
                            <Bar dataKey="valor" radius={[4, 4, 0, 0]} barSize={80}>
                                {chartData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={entry.color} />
                                ))}
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                ) : (
                    <div style={{color: '#999', display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%'}}>
                        Nenhuma movimentação para exibir no gráfico neste mês.
                    </div>
                )}
            </ChartContainer>
        </Container>
    );
};

export default Dashboard;