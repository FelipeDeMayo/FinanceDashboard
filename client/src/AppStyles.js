import styled from 'styled-components';

export const AppContainer = styled.div`
    max-width: 1200px;
    margin: 0 auto;
    padding: var(--space-6) var(--space-5) var(--space-8);
`;

export const Title = styled.h1`
    margin: 0 0 var(--space-6);
    padding-bottom: var(--space-1);
    color: var(--text-primary, #0f172a);
    text-shadow: var(--text-shadow-display);
`;

export const TopBar = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
    background: var(--surface-card);
    padding: var(--space-4) var(--space-6);
    border-radius: var(--radius-lg);
    border: 1px solid var(--border-subtle);
    box-shadow: var(--shadow-sm);
    margin-bottom: var(--space-6);
`;

export const UserActions = styled.div`
    display: flex;
    align-items: center;
    gap: var(--space-3);
`;

export const Avatar = styled.div`
    width: 40px;
    height: 40px;
    border-radius: 50%;
    background-color: ${(props) => props.color + '15'};
    display: flex;
    align-items: center;
    justify-content: center;
    border: 2px solid ${(props) => props.color};
    overflow: hidden;
`;

export const UserProfile = styled.div`
    display: flex;
    flex-direction: column;

    span {
        font-size: var(--text-xs);
        line-height: var(--leading-snug);
        color: var(--text-secondary, #64748b);
    }
    strong {
        font-size: var(--text-xs);
        color: var(--text-primary, #1e293b);
        font-weight: 600;
        letter-spacing: var(--tracking-normal);
    }
`;

export const Grid = styled.div`
    display: grid;
    grid-template-columns: 1fr 1.5fr;
    gap: var(--space-6);
    margin-bottom: var(--space-6);
    align-items: stretch;

    @media (max-width: 768px) {
        grid-template-columns: 1fr;
    }
`;
