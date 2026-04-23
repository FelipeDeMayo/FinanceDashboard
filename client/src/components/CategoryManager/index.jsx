import { useState, useEffect, useCallback } from 'react';
import { toast } from 'sonner';
import { Pencil, Trash2, Check, X } from 'lucide-react';
import api from '../../services/api';
import { CATEGORY_COLORS } from '../../constants/categoryColors';
import {
    ModalOverlay,
    ModalContent,
    CloseButton,
    Wrapper,
    Header,
    Title,
    Subtitle,
    List,
    Row,
    RowMain,
    ColorDot,
    Name,
    TypeBadge,
    Actions,
    IconBtn,
    EditPanel,
    EditRow,
    Field,
    Label,
    TextInput,
    TypeToggle,
    TypeButton,
    ColorGrid,
    ColorOption,
    EditActions,
    SaveBtn,
    CancelBtn,
    Empty,
} from './styles';

const CategoryManager = ({ userId, refreshKey, onCategoriesChange, onClose }) => {
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [editingId, setEditingId] = useState(null);
    const [editName, setEditName] = useState('');
    const [editType, setEditType] = useState('expense');
    const [editColor, setEditColor] = useState(CATEGORY_COLORS[0]);
    const [saving, setSaving] = useState(false);

    const load = useCallback(async () => {
        setLoading(true);
        try {
            const res = await api.get(`/categories/${userId}`);
            setCategories(res.data);
        } catch {
            toast.error('Não foi possível carregar as categorias.');
        } finally {
            setLoading(false);
        }
    }, [userId]);

    useEffect(() => {
        load();
    }, [load, refreshKey]);

    const startEdit = (cat) => {
        setEditingId(cat.id);
        setEditName(cat.name);
        setEditType(cat.type);
        setEditColor(cat.hex_color || CATEGORY_COLORS[0]);
    };

    const cancelEdit = () => {
        setEditingId(null);
    };

    const saveEdit = async () => {
        if (!editingId) return;
        const name = editName.trim();
        if (!name) {
            toast.warning('Informe um nome para a categoria.');
            return;
        }
        setSaving(true);
        try {
            const { data } = await api.put(`/categories/${editingId}`, {
                user_id: userId,
                name,
                type: editType,
                hex_color: editColor,
            });
            setCategories((prev) => prev.map((c) => (c.id === data.id ? data : c)));
            setEditingId(null);
            toast.success('Categoria atualizada.');
            if (onCategoriesChange) onCategoriesChange();
        } catch (err) {
            const msg = err.response?.data?.error;
            toast.error(typeof msg === 'string' ? msg : 'Erro ao atualizar categoria.');
        } finally {
            setSaving(false);
        }
    };

    const remove = async (cat) => {
        if (!confirm(`Excluir a categoria "${cat.name}"?`)) return;
        try {
            await api.delete(`/categories/${cat.id}`, { params: { user_id: userId } });
            setCategories((prev) => prev.filter((c) => c.id !== cat.id));
            if (editingId === cat.id) setEditingId(null);
            toast.success('Categoria excluída.');
            if (onCategoriesChange) onCategoriesChange();
        } catch (err) {
            const msg = err.response?.data?.error;
            toast.error(typeof msg === 'string' ? msg : 'Erro ao excluir categoria.');
        }
    };

    return (
        <ModalOverlay onClick={onClose}>
            <ModalContent onClick={e => e.stopPropagation()}>
                
                <CloseButton type="button" onClick={onClose} aria-label="Fechar janela">
                    <X size={20} />
                </CloseButton>

                <Wrapper aria-labelledby="category-manager-title">
                    <Header>
                        <Title id="category-manager-title">Gerenciar categorias</Title>
                        <Subtitle>
                            Edite nome, tipo ou cor, ou exclua categorias que não use mais (desde que não
                            tenham transações vinculadas).
                        </Subtitle>
                    </Header>

                    {loading ? (
                        <Empty>A carregar…</Empty>
                    ) : categories.length === 0 ? (
                        <Empty>Nenhuma categoria ainda. Crie a primeira no formulário ao lado.</Empty>
                    ) : (
                        <List>
                            {categories.map((cat) => (
                                <Row key={cat.id}>
                                    <RowMain>
                                        <ColorDot $color={cat.hex_color} title={cat.hex_color || ''} />
                                        <Name>{cat.name}</Name>
                                        <TypeBadge $income={cat.type === 'income'}>
                                            {cat.type === 'income' ? 'Entrada' : 'Saída'}
                                        </TypeBadge>
                                    </RowMain>
                                    <Actions>
                                        <IconBtn
                                            type="button"
                                            title="Editar"
                                            aria-label={`Editar ${cat.name}`}
                                            onClick={() => startEdit(cat)}
                                            disabled={saving}
                                        >
                                            <Pencil size={16} />
                                        </IconBtn>
                                        <IconBtn
                                            type="button"
                                            title="Excluir"
                                            aria-label={`Excluir ${cat.name}`}
                                            onClick={() => remove(cat)}
                                            disabled={saving}
                                        >
                                            <Trash2 size={16} />
                                        </IconBtn>
                                    </Actions>

                                    {editingId === cat.id && (
                                        <EditPanel>
                                            <EditRow>
                                                <Field>
                                                    <Label htmlFor={`edit-cat-name-${cat.id}`}>Nome</Label>
                                                    <TextInput
                                                        id={`edit-cat-name-${cat.id}`}
                                                        value={editName}
                                                        onChange={(e) => setEditName(e.target.value)}
                                                    />
                                                </Field>
                                                <Field>
                                                    <Label as="span">Tipo</Label>
                                                    <TypeToggle>
                                                        <TypeButton
                                                            type="button"
                                                            $active={editType === 'expense'}
                                                            onClick={() => setEditType('expense')}
                                                        >
                                                            Saída
                                                        </TypeButton>
                                                        <TypeButton
                                                            type="button"
                                                            $active={editType === 'income'}
                                                            onClick={() => setEditType('income')}
                                                        >
                                                            Entrada
                                                        </TypeButton>
                                                    </TypeToggle>
                                                </Field>
                                            </EditRow>
                                            <Field>
                                                <Label as="span">Cor</Label>
                                                <ColorGrid>
                                                    {CATEGORY_COLORS.map((c) => (
                                                        <ColorOption
                                                            key={c}
                                                            type="button"
                                                            $color={c}
                                                            $selected={editColor === c}
                                                            onClick={() => setEditColor(c)}
                                                            title={c}
                                                            aria-label={`Cor ${c}`}
                                                        >
                                                            {editColor === c && (
                                                                <Check
                                                                    size={14}
                                                                    color="#fff"
                                                                    strokeWidth={3}
                                                                    style={{
                                                                        filter: 'drop-shadow(0 1px 1px rgba(0,0,0,0.5))',
                                                                    }}
                                                                />
                                                            )}
                                                        </ColorOption>
                                                    ))}
                                                </ColorGrid>
                                            </Field>
                                            <EditActions>
                                                <SaveBtn type="button" onClick={saveEdit} disabled={saving}>
                                                    {saving ? 'A guardar…' : 'Guardar alterações'}
                                                </SaveBtn>
                                                <CancelBtn type="button" onClick={cancelEdit} disabled={saving}>
                                                    Cancelar
                                                </CancelBtn>
                                            </EditActions>
                                        </EditPanel>
                                    )}
                                </Row>
                            ))}
                        </List>
                    )}
                </Wrapper>
            </ModalContent>
        </ModalOverlay>
    );
};

export default CategoryManager;