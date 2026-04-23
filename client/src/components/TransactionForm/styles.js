import styled from 'styled-components';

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
`;

export const HeaderRow = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: var(--space-5);
    gap: var(--space-3);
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

export const IconButton = styled.button`
    display: flex;
    align-items: center;
    justify-content: center;
    width: 44px;
    height: 44px;
    flex-shrink: 0;
    border: 1px solid var(--border-subtle);
    border-radius: var(--radius-sm);
    background: var(--surface-muted);
    color: var(--text-secondary, #64748b);
    cursor: pointer;
    box-shadow: var(--shadow-xs);
    transition:
        background 0.15s ease,
        color 0.15s ease,
        border-color 0.15s ease,
        box-shadow 0.15s ease;

    &:hover {
        background: var(--surface-card);
        color: var(--text-primary, #0f172a);
        border-color: #cbd5e1;
        box-shadow: var(--shadow-sm);
    }

    &:focus-visible {
        outline: none;
        box-shadow: var(--shadow-focus);
    }
`;

export const Row = styled.div`
    display: flex;
    gap: var(--space-4);

    @media (max-width: 600px) {
        flex-direction: column;
    }
`;

export const Field = styled.div`
    flex: 1;
    min-width: 0;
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

const inputLike = `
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

export const TextInput = styled.input`
    ${inputLike}
`;

const CHEVRON =
    'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="%2364748b" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"%3E%3Cpath d="m6 9 6 6 6-6"/%3E%3C/svg%3E';

export const Select = styled.select`
    ${inputLike}
    padding-right: 40px;
    cursor: pointer;
    appearance: none;
    background-image: url('${CHEVRON}');
    background-repeat: no-repeat;
    background-position: right 12px center;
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

export const CancelButton = styled.button`
    width: 100%;
    margin-top: var(--space-3);
    padding: var(--space-3) var(--space-5);
    border-radius: var(--radius-md);
    border: 1px solid #fecaca;
    background: var(--surface-card);
    color: #b91c1c;
    font-size: var(--text-sm);
    font-weight: 600;
    letter-spacing: var(--tracking-normal);
    line-height: var(--leading-snug);
    font-family: inherit;
    cursor: pointer;
    box-shadow: var(--shadow-xs);
    transition:
        background 0.15s ease,
        border-color 0.15s ease,
        box-shadow 0.15s ease;

    &:hover {
        background: #fef2f2;
        border-color: #f87171;
        box-shadow: var(--shadow-sm);
    }
`;
