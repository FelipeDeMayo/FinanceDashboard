import styled from 'styled-components';

export const Container = styled.div`
    display: flex;
    align-items: center;
    justify-content: center;
    gap: var(--space-5);
    margin-bottom: var(--space-6);
    padding: var(--space-4) var(--space-5);
    background: var(--surface-card);
    border-radius: var(--radius-lg);
    border: 1px solid var(--border-subtle);
    box-shadow: var(--shadow-sm);
`;

export const Button = styled.button`
    background: var(--surface-muted);
    border: 1px solid var(--border-subtle);
    border-radius: var(--radius-full);
    width: 44px;
    height: 44px;
    font-size: var(--text-lg);
    font-weight: 600;
    line-height: 1;
    color: var(--text-secondary, #64748b);
    cursor: pointer;
    transition:
        background 0.15s ease,
        color 0.15s ease,
        box-shadow 0.15s ease,
        transform 0.15s ease;
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: var(--shadow-xs);

    &:hover {
        background: var(--surface-card);
        color: var(--text-primary, #0f172a);
        box-shadow: var(--shadow-sm);
        transform: scale(1.04);
    }

    &:active {
        transform: scale(0.98);
    }
`;

export const Label = styled.span`
    font-family: var(--font-display, 'Plus Jakarta Sans', sans-serif);
    font-size: var(--text-xl);
    font-weight: 600;
    letter-spacing: var(--tracking-tight);
    line-height: var(--leading-tight);
    color: var(--text-primary, #0f172a);
    text-transform: capitalize;
    min-width: 12.5rem;
    text-align: center;
    text-wrap: balance;
    text-shadow: var(--text-shadow-md);
    padding: 0 var(--space-2);
`;
