import styled from 'styled-components';

export const AppContainer = styled.div`
    /* REMOVEMOS O max-width: 1200px; */
    
    width: 100%;
    min-height: 100vh; 
    box-sizing: border-box;
    
    margin: 0; 
    padding: 24px; 
    
    font-family: 'Inter', sans-serif;
    background-color: ${props => props.theme.background};
    color: ${props => props.theme.textNormal};
    transition: background-color 0.3s ease;
`;

export const Title = styled.h1`
    font-size: 1.5rem;
    margin: 0;
    color: ${props => props.theme.textTitle}; 
    transition: color 0.3s ease;
`;

export const TopBar = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
    background: ${props => props.theme.cardBg};
    padding: 16px 24px;
    border-radius: 12px;
    box-shadow: 0 4px 12px rgba(0,0,0,0.03);
    margin-bottom: 24px;
    border: 1px solid ${props => props.theme.border}; 
    transition: all 0.3s ease;
`;

export const ThemeToggle = styled.button`
    background: transparent;
    border: none;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 8px;
    border-radius: 50%;
    color: ${props => props.theme.textMuted};
    transition: all 0.2s;

    &:hover {
        background: ${props => props.theme.iconBg};
        color: ${props => props.theme.textTitle};
    }
`;

export const UserActions = styled.div`
    display: flex;
    align-items: center;
    gap: 12px;
`;

export const Avatar = styled.div`
    width: 40px;
    height: 40px;
    border-radius: 50%;
    background-color: ${props => props.color + '15'};
    display: flex;
    align-items: center;
    justify-content: center;
    border: 2px solid ${props => props.color};
    overflow: hidden;
`;

export const UserProfile = styled.div`
    display: flex;
    flex-direction: column;
    
    span {
        font-size: 0.9rem;
        color: ${props => props.theme.textMuted}; /* Lê do tema */
    }
    strong {
        font-size: 0.8rem;
        color: ${props => props.theme.textTitle}; /* Lê do tema */
        font-weight: 600;
    }
`;

export const Grid = styled.div`
    display: grid;
    grid-template-columns: 1fr 1.5fr; 
    gap: 24px; 
    margin-bottom: 24px;
    align-items: stretch; 

    @media (max-width: 768px) {
        grid-template-columns: 1fr;
    }
`;