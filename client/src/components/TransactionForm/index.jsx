import { useState, useEffect } from 'react';
import { toast } from 'sonner';
import { RotateCw, Settings } from 'lucide-react'; 
import api from '../../services/api';
import {
    Container,
    HeaderRow,
    Title,
    IconButton,
    Field,
    Label,
    TextInput,
    Select,
    Row,
    TypeToggle,
    TypeButton,
    SubmitButton,
    CancelButton,
} from './styles';

const firstCategoryIdForType = (type, cats) => {
    const match = cats.filter((c) => c.type === type);
    return match.length ? String(match[0].id) : '';
};

const TransactionForm = ({ 
    userId, 
    onSuccess, 
    transactionToEdit, 
    setTransactionToEdit, 
    categoriesRefreshKey = 0,
    onOpenCategoryModal,
    onOpenCategoryManager 
}) => {
    const [categories, setCategories] = useState([]);
    const [formData, setFormData] = useState({
        description: '',
        amount: '',
        displayAmount: '',
        date: '',
        type: 'expense',
        categoryId: '',
    });

    const categoriesForType = categories.filter((c) => c.type === formData.type);

    useEffect(() => {
        api.get(`/categories/${userId}`)
            .then((res) => setCategories(res.data))
            .catch(() => toast.error('Erro ao carregar categorias.'));
    }, [userId, categoriesRefreshKey]);

    useEffect(() => {
        if (transactionToEdit) {
            const formatForDisplay = new Intl.NumberFormat('pt-BR', {
                minimumFractionDigits: 2,
            }).format(transactionToEdit.amount);
            // eslint-disable-next-line
            setFormData({
                description: transactionToEdit.description,
                amount: String(transactionToEdit.amount),
                displayAmount: formatForDisplay,
                type: transactionToEdit.type,
                categoryId: String(transactionToEdit.category_id),
                date: new Date(transactionToEdit.date).toISOString().split('T')[0],
            });
        } else {
            setFormData({
                description: '',
                amount: '',
                displayAmount: '',
                date: '',
                type: 'expense',
                categoryId: firstCategoryIdForType('expense', categories),
            });
        }
    }, [transactionToEdit, categories]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleCurrencyChange = (e) => {
        let value = e.target.value;
        value = value.replace(/\D/g, '');

        if (!value) {
            setFormData((prev) => ({ ...prev, amount: '', displayAmount: '' }));
            return;
        }

        const numberValue = (Number(value) / 100).toFixed(2);

        const formattedValue = new Intl.NumberFormat('pt-BR', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
        }).format(Number(numberValue));
        setFormData((prev) => ({
            ...prev,
            amount: numberValue,
            displayAmount: formattedValue,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!formData.amount || formData.amount <= 0) {
            toast.warning('Por favor, insira um valor válido.');
            return;
        }

        const categoryIdNum = parseInt(formData.categoryId, 10);
        if (!Number.isFinite(categoryIdNum)) {
            toast.warning(
                `Crie uma categoria do tipo ${formData.type === 'income' ? 'entrada (receita)' : 'saída (despesa)'} antes de lançar.`
            );
            return;
        }

        const data = {
            user_id: userId,
            category_id: categoryIdNum,
            amount: parseFloat(formData.amount),
            type: formData.type,
            date: formData.date,
            description: formData.description,
        };

        try {
            if (transactionToEdit) {
                await api.put(`/transactions/${transactionToEdit.id}`, data);
                toast.success('Transação atualizada com sucesso!');
            } else {
                await api.post('/transactions', data);
                toast.success('Nova transação adicionada! 🎉');
            }

            if (onSuccess) onSuccess();

            setFormData({
                description: '',
                amount: '',
                displayAmount: '',
                date: '',
                type: 'expense',
                categoryId: firstCategoryIdForType('expense', categories),
            });
        } catch (error) {
            console.error(error);
            const apiMsg = error.response?.data?.error;
            toast.error(
                typeof apiMsg === 'string' ? apiMsg : 'Ocorreu um erro ao salvar a transação.'
            );
        }
    };

    return (
        <Container onSubmit={handleSubmit}>
            <HeaderRow>
                <Title>{transactionToEdit ? 'Editar transação' : 'Nova transação'}</Title>
                <IconButton
                    type="button"
                    onClick={() => window.location.reload()}
                    title="Recarregar página"
                    aria-label="Recarregar página"
                >
                    <RotateCw size={18} strokeWidth={2} />
                </IconButton>
            </HeaderRow>

            <Field>
                <Label htmlFor="transaction-description">Descrição</Label>
                <TextInput
                    id="transaction-description"
                    name="description"
                    placeholder="Ex.: Mercado, Uber, salário…"
                    value={formData.description}
                    onChange={handleChange}
                    required
                    autoComplete="off"
                />
            </Field>

            <Row>
                <Field>
                    <Label htmlFor="transaction-amount">Valor (R$)</Label>
                    <TextInput
                        id="transaction-amount"
                        name="displayAmount"
                        type="text"
                        inputMode="decimal"
                        placeholder="0,00"
                        value={formData.displayAmount}
                        onChange={handleCurrencyChange}
                        required
                    />
                </Field>
                <Field>
                    <Label htmlFor="transaction-date">Data</Label>
                    <TextInput
                        id="transaction-date"
                        name="date"
                        type="date"
                        value={formData.date}
                        onChange={handleChange}
                        required
                    />
                </Field>
            </Row>

            <Row>
                <Field>
                    <Label as="span">Tipo</Label>
                    <TypeToggle role="group" aria-label="Tipo da transação">
                        <TypeButton
                            type="button"
                            $active={formData.type === 'expense'}
                            onClick={() =>
                                setFormData((prev) => ({
                                    ...prev,
                                    type: 'expense',
                                    categoryId: firstCategoryIdForType('expense', categories),
                                }))
                            }
                        >
                            Saída
                        </TypeButton>
                        <TypeButton
                            type="button"
                            $active={formData.type === 'income'}
                            onClick={() =>
                                setFormData((prev) => ({
                                    ...prev,
                                    type: 'income',
                                    categoryId: firstCategoryIdForType('income', categories),
                                }))
                            }
                        >
                            Entrada
                        </TypeButton>
                    </TypeToggle>
                </Field>
                
                <Field>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                        <Label htmlFor="transaction-category" style={{ margin: 0 }}>Categoria</Label>
                        
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                            <button
                                type="button"
                                onClick={onOpenCategoryManager}
                                title="Gerenciar Categorias"
                                style={{ background: 'none', border: 'none', color: '#64748b', cursor: 'pointer', display: 'flex', alignItems: 'center' }}
                            >
                                <Settings size={16} />
                            </button>
                            <button 
                                type="button" 
                                onClick={onOpenCategoryModal}
                                style={{ background: 'none', border: 'none', color: '#3b82f6', fontSize: '0.85rem', fontWeight: '600', cursor: 'pointer' }}
                            >
                                + Criar Nova
                            </button>
                        </div>
                    </div>
                    
                    <Select
                        id="transaction-category"
                        name="categoryId"
                        value={formData.categoryId}
                        onChange={handleChange}
                        required
                        disabled={categoriesForType.length === 0}
                    >
                        {categoriesForType.length === 0 ? (
                            <option value="">
                                Nenhuma categoria deste tipo — crie em &quot;Nova categoria&quot;
                            </option>
                        ) : (
                            categoriesForType.map((cat) => (
                                <option key={cat.id} value={String(cat.id)}>
                                    {cat.name}
                                </option>
                            ))
                        )}
                    </Select>
                </Field>
            </Row>

            <SubmitButton type="submit">
                {transactionToEdit ? 'Salvar alterações' : 'Adicionar transação'}
            </SubmitButton>

            {transactionToEdit && (
                <CancelButton type="button" onClick={() => setTransactionToEdit(null)}>
                    Cancelar edição
                </CancelButton>
            )}
        </Container>
    );
};

export default TransactionForm;