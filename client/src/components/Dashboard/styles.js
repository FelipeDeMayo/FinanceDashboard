import styled from 'styled-components';

export const Container = styled.div`
    padding: var(--space-6) var(--space-6) var(--space-7);
    background: var(--surface-card);
    border-radius: var(--radius-lg);
    margin-bottom: var(--space-6);
    border: 1px solid var(--border-subtle);
    box-shadow: var(--shadow-card);
`;

export const Header = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: var(--space-6);
    padding-bottom: var(--space-4);
    border-bottom: 1px solid var(--border-subtle);

    h2 {
        display: flex;
        align-items: center;
        gap: var(--space-3);
        font-family: var(--font-display, 'Plus Jakarta Sans', sans-serif);
        font-size: var(--text-2xl);
        font-weight: 600;
        letter-spacing: var(--tracking-tight);
        line-height: var(--leading-tight);
        color: var(--text-primary, #0f172a);
        text-shadow: var(--text-shadow-md);
    }
`;

export const CardsContainer = styled.div`
    display: flex;
    gap: var(--space-5);
    margin-bottom: var(--space-7);

    @media (max-width: 600px) {
        flex-direction: column;
    }
`;

export const Card = styled.div`
    flex: 1;
    padding: var(--space-5) var(--space-5) var(--space-6);
    background: var(--surface-muted);
    border-radius: var(--radius-md);
    text-align: center;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: var(--space-3);
    border: 1px solid var(--border-subtle);
    box-shadow: var(--shadow-xs);
    transition:
        box-shadow 0.2s ease,
        transform 0.2s ease;

    &:hover {
        box-shadow: var(--shadow-sm);
        transform: translateY(-1px);
    }

    > div:last-child {
        display: flex;
        flex-direction: column;
        gap: var(--space-2);
        align-items: center;
    }

    span {
        font-size: var(--text-xs);
        font-weight: 500;
        letter-spacing: 0.04em;
        line-height: var(--leading-snug);
        color: var(--text-secondary, #64748b);
    }

    strong {
        font-size: var(--text-xl);
        font-weight: 700;
        font-variant-numeric: tabular-nums;
        letter-spacing: var(--tracking-tight);
        line-height: var(--leading-tight);
        font-family: var(--font-body, 'Inter', sans-serif);
        text-shadow: var(--text-shadow-sm);
        color: ${(props) => props.color || '#0f172a'};
    }
`;

export const ChartContainer = styled.div`
    margin-top: var(--space-2);
    background: var(--surface-muted);
    padding: var(--space-6);
    border-radius: var(--radius-md);
    border: 1px solid var(--border-subtle);
    box-shadow: var(--shadow-xs);
    height: 400px;
    width: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
`;

export const IconWrapper = styled.div`
    width: 48px;
    height: 48px;
    border-radius: var(--radius-sm);
    background-color: ${(props) => props.color || '#f1f5f9'};
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: inset 0 1px 2px rgba(255, 255, 255, 0.6);
`;
