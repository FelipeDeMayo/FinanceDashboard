import styled from 'styled-components';

export const ModalOverlay = styled.div`
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: rgba(0, 0, 0, 0.6);
    backdrop-filter: blur(4px); /* Efeito de desfoque moderno */
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 1000; /* Garante que fique por cima de tudo */
`;

export const ModalContent = styled.div`
    width: 100%;
    max-width: 400px;
    background: ${props => props.theme.cardBg};
    border-radius: 12px;
    padding: 24px;
    box-shadow: 0 10px 25px rgba(0,0,0,0.2);
    position: relative;
    border: 1px solid ${props => props.theme.border};
`;

export const CloseButton = styled.button`
    position: absolute;
    top: 16px;
    right: 16px;
    background: none;
    border: none;
    cursor: pointer;
    color: ${props => props.theme.textMuted};
    transition: color 0.2s;

    &:hover {
        color: ${props => props.theme.textTitle};
    }
`;

export const Container = styled.form`
    background: var(--surface-card);
    padding: var(--space-6) var(--space-6) var(--space-7);
    border-radius: var(--radius-lg);
    border: 1px solid var(--border-subtle);
    box-shadow: var(--shadow-card);
    display: flex;
    flex-direction: column;
    height: 100%;
    box-sizing: border-box;
    gap: 0;
`;

export const Title = styled.h3`
    margin: 0 0 var(--space-5) 0;
    font-size: var(--text-lg);
    font-weight: 600;
    letter-spacing: var(--tracking-normal);
    line-height: var(--leading-snug);
    font-family: var(--font-display, 'Plus Jakarta Sans', sans-serif);
    color: var(--text-primary, #0f172a);
    text-shadow: var(--text-shadow-sm);
`;

export const Field = styled.div`
    margin-bottom: var(--space-5);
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
    font-weight: 450;
    color: var(--text-primary, #0f172a);
    background: var(--surface-card);
    transition:
        border-color 0.15s ease,
        box-shadow 0.15s ease;

    &::placeholder {
        color: var(--text-muted, #94a3b8);
        font-weight: 400;
    }

    &:hover {
        border-color: #cbd5e1;
    }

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
    box-shadow: inset 0 1px 2px rgba(15, 23, 42, 0.04);
`;

export const TypeButton = styled.button`
    flex: 1;
    border: none;
    border-radius: var(--radius-sm);
    padding: var(--space-3) var(--space-4);
    font-size: var(--text-xs);
    font-weight: 600;
    letter-spacing: var(--tracking-normal);
    line-height: var(--leading-snug);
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
        box-shadow: none;

        &:hover {
            color: #334155;
        }
    `}
`;

export const ColorSection = styled.div`
    margin-bottom: var(--space-5);
`;

export const ColorGrid = styled.div`
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-3);
`;

export const ColorOption = styled.button`
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 36px;
    height: 36px;
    border-radius: 50%;
    background-color: ${(props) => props.color};
    cursor: pointer;
    border: none;
    padding: 0;
    flex-shrink: 0;
    transition:
        transform 0.15s ease,
        box-shadow 0.15s ease;

    box-shadow: ${(p) =>
        p.$isSelected
            ? `0 0 0 2px #ffffff, 0 0 0 4px #0f172a, 0 4px 12px rgba(15, 23, 42, 0.18)`
            : `inset 0 1px 2px rgba(255, 255, 255, 0.35)`};

    transform: ${(p) => (p.$isSelected ? 'scale(1.06)' : 'scale(1)')};

    &:hover {
        transform: scale(${(p) => (p.$isSelected ? 1.06 : 1.05)});
    }

    &:focus-visible {
        outline: none;
        box-shadow:
            0 0 0 2px #ffffff,
            0 0 0 4px #6366f1,
            0 4px 12px rgba(99, 102, 241, 0.25);
    }
`;

export const SubmitButton = styled.button`
    margin-top: auto;
    width: 100%;
    border: none;
    border-radius: var(--radius-md);
    padding: var(--space-4) var(--space-5);
    font-size: var(--text-sm);
    font-weight: 600;
    letter-spacing: var(--tracking-normal);
    line-height: var(--leading-snug);
    font-family: inherit;
    color: #ffffff;
    cursor: pointer;
    background: linear-gradient(135deg, #4f46e5 0%, #6366f1 45%, #7c3aed 100%);
    box-shadow: 0 2px 12px rgba(79, 70, 229, 0.38);
    transition:
        transform 0.15s ease,
        box-shadow 0.15s ease,
        filter 0.15s ease;

    &:hover {
        transform: translateY(-1px);
        box-shadow: 0 8px 28px rgba(79, 70, 229, 0.45);
        filter: brightness(1.03);
    }

    &:active {
        transform: translateY(0);
    }
`;
