import styled from 'styled-components';

export const ModalOverlay = styled.div`
    position: fixed; top: 0; left: 0; right: 0; bottom: 0;
    background-color: rgba(0, 0, 0, 0.6);
    backdrop-filter: blur(4px);
    display: flex; align-items: center; justify-content: center;
    z-index: 1000;
`;

export const ModalContent = styled.div`
    width: 100%; max-width: 500px; /* Um pouco mais largo para caber a lista */
    max-height: 80vh; /* Se tiver muitas categorias, não vaza da tela */
    overflow-y: auto; /* Adiciona barra de rolagem interna se precisar */
    background: ${props => props.theme.cardBg};
    border-radius: 12px; padding: 24px;
    box-shadow: 0 10px 25px rgba(0,0,0,0.2);
    position: relative; border: 1px solid ${props => props.theme.border};
`;

export const CloseButton = styled.button`
    position: absolute; top: 16px; right: 16px;
    background: none; border: none; cursor: pointer;
    color: ${props => props.theme.textMuted};
    transition: color 0.2s;
    &:hover { color: ${props => props.theme.textTitle}; }
`;

export const Wrapper = styled.section`
    margin-bottom: var(--space-6);
    background: var(--surface-card);
    padding: var(--space-6);
    border-radius: var(--radius-lg);
    border: 1px solid var(--border-subtle);
    box-shadow: var(--shadow-card);
`;

export const Header = styled.div`
    margin-bottom: var(--space-5);
    padding-bottom: var(--space-4);
    border-bottom: 1px solid var(--border-subtle);
`;

export const Title = styled.h3`
    margin: 0;
    font-size: var(--text-lg);
    font-weight: 600;
    letter-spacing: var(--tracking-normal);
    line-height: var(--leading-snug);
    font-family: var(--font-display, 'Plus Jakarta Sans', sans-serif);
    color: var(--text-primary, #0f172a);
    text-shadow: var(--text-shadow-sm);
`;

export const Subtitle = styled.p`
    margin: var(--space-2) 0 0;
    font-size: var(--text-xs);
    color: var(--text-secondary, #64748b);
    line-height: var(--leading-snug);
`;

export const List = styled.ul`
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: var(--space-3);
`;

export const Row = styled.li`
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--space-3);
    padding: var(--space-4);
    border: 1px solid var(--border-subtle);
    border-radius: var(--radius-md);
    background: var(--surface-muted);
`;

export const RowMain = styled.div`
    display: flex;
    align-items: center;
    gap: var(--space-3);
    flex: 1;
    min-width: 0;
`;

export const ColorDot = styled.span`
    width: 14px;
    height: 14px;
    border-radius: 50%;
    flex-shrink: 0;
    background: ${(p) => p.$color || '#cbd5e1'};
    box-shadow: inset 0 1px 2px rgba(255, 255, 255, 0.4);
`;

export const Name = styled.span`
    font-weight: 600;
    font-size: var(--text-sm);
    color: var(--text-primary, #0f172a);
`;

export const TypeBadge = styled.span`
    font-size: var(--text-2xs);
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: var(--tracking-caps);
    padding: var(--space-1) var(--space-2);
    border-radius: var(--radius-sm);
    background: ${(p) => (p.$income ? '#dcfce7' : '#fee2e2')};
    color: ${(p) => (p.$income ? '#166534' : '#991b1b')};
`;

export const Actions = styled.div`
    display: flex;
    gap: var(--space-2);
    flex-shrink: 0;
`;

export const IconBtn = styled.button`
    display: flex;
    align-items: center;
    justify-content: center;
    width: 36px;
    height: 36px;
    border: 1px solid var(--border-subtle);
    border-radius: var(--radius-sm);
    background: var(--surface-card);
    color: var(--text-secondary, #64748b);
    cursor: pointer;
    transition:
        background 0.15s ease,
        color 0.15s ease,
        box-shadow 0.15s ease;

    &:hover {
        background: var(--surface-muted);
        color: var(--text-primary, #0f172a);
        box-shadow: var(--shadow-xs);
    }

    &:disabled {
        opacity: 0.5;
        cursor: not-allowed;
    }
`;

export const EditPanel = styled.div`
    width: 100%;
    flex-basis: 100%;
    margin-top: var(--space-3);
    padding-top: var(--space-4);
    border-top: 1px solid var(--border-subtle);
    display: flex;
    flex-direction: column;
    gap: var(--space-4);
`;

export const EditRow = styled.div`
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-4);
    align-items: flex-end;
`;

export const Field = styled.div`
    flex: 1;
    min-width: 160px;
`;

export const Label = styled.label`
    display: block;
    font-size: var(--text-2xs);
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: var(--tracking-caps);
    color: var(--text-secondary, #64748b);
    margin-bottom: var(--space-2);
    line-height: var(--leading-tight);
`;

export const TextInput = styled.input`
    width: 100%;
    box-sizing: border-box;
    border: 1px solid var(--border-subtle);
    border-radius: var(--radius-sm);
    padding: var(--space-3) var(--space-4);
    font-size: var(--text-sm);
    line-height: var(--leading-normal);
    font-family: inherit;
    font-weight: 400;
    color: var(--text-primary, #0f172a);
    background: var(--surface-card);

    &:focus {
        outline: none;
        border-color: #6366f1;
        box-shadow: var(--shadow-focus);
    }
`;

export const TypeToggle = styled.div`
    display: flex;
    padding: var(--space-1);
    border-radius: var(--radius-md);
    background: var(--surface-muted);
    border: 1px solid var(--border-subtle);
    gap: var(--space-1);
`;

export const TypeButton = styled.button`
    flex: 1;
    border: none;
    border-radius: var(--radius-sm);
    padding: var(--space-2) var(--space-3);
    font-size: var(--text-xs);
    font-weight: 600;
    font-family: inherit;
    cursor: pointer;
    transition:
        background 0.15s ease,
        color 0.15s ease,
        box-shadow 0.15s ease;

    ${(p) =>
        p.$active
            ? `
        background: var(--surface-card);
        color: #0f172a;
        box-shadow: var(--shadow-xs);
    `
            : `
        background: transparent;
        color: #64748b;
        &:hover { color: #334155; }
    `}
`;

export const ColorGrid = styled.div`
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-2);
`;

export const ColorOption = styled.button`
    display: flex;
    align-items: center;
    justify-content: center;
    width: 28px;
    height: 28px;
    border-radius: 50%;
    background-color: ${(p) => p.$color};
    border: none;
    cursor: pointer;
    padding: 0;
    box-shadow: ${(p) =>
        p.$selected
            ? `0 0 0 2px #fff, 0 0 0 3px #0f172a`
            : `inset 0 1px 2px rgba(255,255,255,0.35)`};
    transform: ${(p) => (p.$selected ? 'scale(1.08)' : 'scale(1)')};
    transition: transform 0.15s ease;

    &:hover {
        transform: scale(1.06);
    }
`;

export const EditActions = styled.div`
    display: flex;
    gap: var(--space-2);
    flex-wrap: wrap;
`;

export const SaveBtn = styled.button`
    padding: var(--space-3) var(--space-4);
    border: none;
    border-radius: var(--radius-sm);
    font-size: var(--text-xs);
    font-weight: 600;
    font-family: inherit;
    color: #fff;
    cursor: pointer;
    background: linear-gradient(135deg, #4f46e5 0%, #6366f1 45%, #7c3aed 100%);
    box-shadow: 0 2px 10px rgba(79, 70, 229, 0.35);

    &:hover {
        filter: brightness(1.05);
    }
`;

export const CancelBtn = styled.button`
    padding: var(--space-3) var(--space-4);
    border: 1px solid var(--border-subtle);
    border-radius: var(--radius-sm);
    font-size: var(--text-xs);
    font-weight: 600;
    font-family: inherit;
    background: var(--surface-card);
    color: var(--text-secondary, #64748b);
    cursor: pointer;

    &:hover {
        border-color: #cbd5e1;
        color: var(--text-primary, #0f172a);
    }
`;

export const Empty = styled.p`
    margin: 0;
    padding: var(--space-6);
    text-align: center;
    font-size: var(--text-sm);
    color: var(--text-secondary, #64748b);
    background: var(--surface-muted);
    border-radius: var(--radius-md);
    border: 1px dashed #cbd5e1;
`;
