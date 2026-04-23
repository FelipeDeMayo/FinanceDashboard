import { Container, Button, Label } from './styles';

const MonthSelector = ({ currentDate, onMonthChange }) => {
    
    const handlePrev = () => {
        const newDate = new Date(currentDate);
        newDate.setMonth(newDate.getMonth() - 1);
        onMonthChange(newDate);
    };

    const handleNext = () => {
        const newDate = new Date(currentDate);
        newDate.setMonth(newDate.getMonth() + 1);
        onMonthChange(newDate);
    };

    // Formata a data para "Janeiro de 2026"
    const formattedDate = currentDate.toLocaleDateString('pt-BR', {
        month: 'long',
        year: 'numeric'
    });

    return (
        <Container>
            <Button onClick={handlePrev}>&lt;</Button>
            <Label>{formattedDate}</Label>
            <Button onClick={handleNext}>&gt;</Button>
        </Container>
    );
};

export default MonthSelector;