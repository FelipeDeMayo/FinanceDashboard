import { useState } from 'react';
import { toast } from 'sonner';
import { Check, X } from 'lucide-react';
import api from '../../services/api';
import { CATEGORY_COLORS } from '../../constants/categoryColors';
import {
    Container,
    Title,
    Field,
    Label,
    TextInput,
    TypeToggle,
    TypeButton,
    ColorSection,
    ColorGrid,
    ColorOption,
    SubmitButton,
    CloseButton,
    ModalOverlay,  
    ModalContent    
} from './styles';

const CategoryForm = ({ userId, onSuccess, onClose }) => {
    const [name, setName] = useState('');
    const [type, setType] = useState('expense');
    const [color, setColor] = useState(CATEGORY_COLORS[0]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            await api.post('/categories', {
                user_id: userId,
                name,
                type,
                hex_color: color,
            });

            toast.success('Categoria criada com sucesso!');
            setName('');
            setType('expense');
            setColor(CATEGORY_COLORS[0]);
            
            if (onSuccess) onSuccess();
            if (onClose) onClose(); 
            
        } catch (error) {
            console.error('Erro ao criar categoria:', error);
            const msg = error.response?.data?.error;
            toast.error(typeof msg === 'string' ? msg : 'Erro ao criar categoria.');
        }
    };

    return (
        <ModalOverlay onClick={onClose}>
            <ModalContent onClick={e => e.stopPropagation()}>
                
                <CloseButton type="button" onClick={onClose} aria-label="Fechar janela">
                    <X size={20} />
                </CloseButton>

                <Container onSubmit={handleSubmit}>
                    <Title>Nova Categoria</Title>

                    <Field>
                        <Label htmlFor="category-name">Nome</Label>
                        <TextInput
                            id="category-name"
                            placeholder="Ex.: Lazer, Moradia, Freelance…"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                            autoComplete="off"
                        />
                    </Field>

                    <Field>
                        <Label as="span">Tipo de movimentação</Label>
                        <TypeToggle role="group" aria-label="Tipo da categoria">
                            <TypeButton
                                type="button"
                                $active={type === 'expense'}
                                onClick={() => setType('expense')}
                            >
                                Saída (despesa)
                            </TypeButton>
                            <TypeButton
                                type="button"
                                $active={type === 'income'}
                                onClick={() => setType('income')}
                            >
                                Entrada (receita)
                            </TypeButton>
                        </TypeToggle>
                    </Field>

                    <ColorSection>
                        <Label as="span">Cor da categoria</Label>
                        <ColorGrid>
                            {CATEGORY_COLORS.map((c) => (
                                <ColorOption
                                    key={c}
                                    color={c}
                                    $isSelected={color === c}
                                    onClick={() => setColor(c)}
                                    type="button"
                                    title={`Cor ${c}`}
                                    aria-label={`Selecionar cor ${c}`}
                                    aria-pressed={color === c}
                                >
                                    {color === c && (
                                        <Check
                                            size={16}
                                            strokeWidth={2.75}
                                            color="#ffffff"
                                            style={{
                                                filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.45))',
                                            }}
                                        />
                                    )}
                                </ColorOption>
                            ))}
                        </ColorGrid>
                    </ColorSection>

                    <SubmitButton type="submit">Criar categoria</SubmitButton>
                </Container>
            </ModalContent>
        </ModalOverlay>
    );
};

export default CategoryForm;