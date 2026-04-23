import styled from 'styled-components';

export const Container = styled.div`
    margin-top: var(--space-2);
    background: var(--surface-card);
    padding: var(--space-6) var(--space-6) var(--space-7);
    border-radius: var(--radius-lg);
    border: 1px solid var(--border-subtle);
    box-shadow: var(--shadow-card);
`;

export const HeaderContainer = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: var(--space-4);
    margin-bottom: var(--space-5);
    padding-bottom: var(--space-4);
    border-bottom: 1px solid var(--border-subtle);

    h3 {
        margin: 0;
        font-family: var(--font-display, 'Plus Jakarta Sans', sans-serif);
        font-size: var(--text-lg);
        font-weight: 600;
        letter-spacing: var(--tracking-normal);
        line-height: var(--leading-snug);
        color: var(--text-primary, #0f172a);
        text-shadow: var(--text-shadow-sm);
    }
`;

export const Controls = styled.div`
    display: flex;
    gap: var(--space-3);
    align-items: center;
    flex-wrap: wrap;
`;

export const SearchInput = styled.input`
    padding: var(--space-3) var(--space-4);
    border: 1px solid var(--border-subtle);
    border-radius: var(--radius-sm);
    font-family: inherit;
    font-size: var(--text-sm);
    line-height: var(--leading-normal);
    font-weight: 450;
    color: var(--text-primary, #0f172a);
    background: var(--surface-card);
    outline: none;
    transition:
        border-color 0.15s ease,
        box-shadow 0.15s ease;
    min-width: 200px;

    &::placeholder {
        color: var(--text-muted, #94a3b8);
    }

    &:hover {
        border-color: #cbd5e1;
    }

    &:focus {
        border-color: #6366f1;
        box-shadow: var(--shadow-focus);
    }
`;

export const SelectFilter = styled.select`
    padding: var(--space-3) var(--space-4);
    border: 1px solid var(--border-subtle);
    border-radius: var(--radius-sm);
    font-family: inherit;
    font-size: var(--text-xs);
    font-weight: 500;
    line-height: var(--leading-snug);
    background-color: var(--surface-card);
    color: var(--text-primary, #0f172a);
    outline: none;
    cursor: pointer;
    transition:
        border-color 0.15s ease,
        box-shadow 0.15s ease;

    &:hover {
        border-color: #cbd5e1;
    }

    &:focus {
        border-color: #6366f1;
        box-shadow: var(--shadow-focus);
    }
`;

export const ExportButton = styled.button`
    padding: var(--space-3) var(--space-4);
    background: linear-gradient(135deg, #059669 0%, #10b981 50%, #34d399 100%);
    color: white;
    border: none;
    border-radius: var(--radius-sm);
    font-size: var(--text-xs);
    font-weight: 600;
    letter-spacing: var(--tracking-normal);
    line-height: var(--leading-snug);
    cursor: pointer;
    box-shadow: 0 2px 8px rgba(16, 185, 129, 0.35);
    transition:
        transform 0.15s ease,
        box-shadow 0.15s ease,
        filter 0.15s ease;
    display: flex;
    align-items: center;
    gap: var(--space-2);

    &:hover {
        transform: translateY(-1px);
        box-shadow: 0 4px 16px rgba(16, 185, 129, 0.45);
        filter: brightness(1.03);
    }

    &:active {
        transform: translateY(0);
    }
`;

export const Table = styled.table`
    width: 100%;
    border-collapse: collapse;
    margin-top: var(--space-3);

    th {
        text-align: left;
        padding: var(--space-3) var(--space-4);
        border-bottom: 2px solid #e2e8f0;
        color: var(--text-secondary, #64748b);
        font-weight: 600;
        text-transform: uppercase;
        font-size: var(--text-2xs);
        letter-spacing: var(--tracking-caps);
        line-height: var(--leading-tight);
    }

    td {
        padding: var(--space-4) var(--space-4);
        border-bottom: 1px solid #f1f5f9;
        color: var(--text-primary, #0f172a);
        font-size: var(--text-sm);
        line-height: var(--leading-normal);
        font-weight: 450;
        vertical-align: middle;
    }

    td:nth-child(4) {
        font-variant-numeric: tabular-nums;
        font-weight: 600;
        text-shadow: var(--text-shadow-sm);
    }

    tbody tr:hover {
        background-color: var(--surface-muted);
    }
`;

export const ActionButton = styled.button`
    background: var(--surface-card);
    border: 1px solid ${(props) => props.color || '#e2e8f0'};
    color: ${(props) => props.color || '#475569'};
    padding: var(--space-2) var(--space-3);
    border-radius: var(--radius-sm);
    cursor: pointer;
    margin: 0 var(--space-1);
    font-size: var(--text-xs);
    font-weight: 600;
    letter-spacing: var(--tracking-normal);
    line-height: var(--leading-snug);
    box-shadow: var(--shadow-xs);
    transition:
        background 0.15s ease,
        color 0.15s ease,
        box-shadow 0.15s ease,
        transform 0.15s ease;

    &:hover {
        background: ${(props) => props.color || '#64748b'};
        color: white;
        box-shadow: var(--shadow-sm);
        transform: translateY(-1px);
    }
`;

export const EmptyStateContainer = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: var(--space-8) var(--space-5);
    text-align: center;
    background: linear-gradient(180deg, var(--surface-muted) 0%, #f1f5f9 100%);
    border-radius: var(--radius-lg);
    border: 1px dashed #cbd5e1;
    margin-top: var(--space-5);
    box-shadow: inset 0 1px 2px rgba(255, 255, 255, 0.8);

    h4 {
        margin: var(--space-4) 0 var(--space-2);
        color: var(--text-primary, #334155);
        font-size: var(--text-md);
        font-family: var(--font-display, 'Plus Jakarta Sans', sans-serif);
        font-weight: 600;
        letter-spacing: var(--tracking-normal);
        line-height: var(--leading-snug);
        text-shadow: var(--text-shadow-sm);
    }

    p {
        margin: 0;
        color: var(--text-secondary, #64748b);
        max-width: 28rem;
        font-size: var(--text-sm);
        line-height: var(--leading-relaxed);
    }
`;

export const EmptyStateIcon = styled.div`
    width: 80px;
    height: 80px;
    filter: drop-shadow(0 4px 12px rgba(15, 23, 42, 0.08));

    @keyframes float {
        0% {
            transform: translateY(0px);
        }
        50% {
            transform: translateY(-10px);
        }
        100% {
            transform: translateY(0px);
        }
    }

    animation: float 3s ease-in-out infinite;
`;
