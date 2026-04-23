import { useState } from 'react';
import { Toaster } from 'sonner';
import { AppContainer, Title, Grid } from './AppStyles';

import CategoryForm from './components/CategoryForm';
import CategoryManager from './components/CategoryManager';
import TransactionForm from './components/TransactionForm';
import Dashboard from './components/Dashboard';
import TransactionList from './components/TransactionList';
import MonthSelector from './components/MonthSelector';

function App() {
  const userId = 1; 
  
  const [currentDate, setCurrentDate] = useState(new Date());
  const [updateKey, setUpdateKey] = useState(0);
  const [transactionToEdit, setTransactionToEdit] = useState(null);

  const selectedMonth = currentDate.getMonth() + 1;
  const selectedYear = currentDate.getFullYear();

  const handleUpdate = () => {
    setUpdateKey(prev => prev + 1);
    setTransactionToEdit(null); 
  };

  return (
    <AppContainer>
      <Toaster position="top-right" richColors />
      
      <Title>💰 Finance Dashboard</Title>
      
      <MonthSelector currentDate={currentDate} onMonthChange={setCurrentDate} />

      <Dashboard 
          userId={userId} 
          month={selectedMonth} 
          year={selectedYear} 
          key={`dash-${updateKey}`} 
      />
      
      <Grid>
        <CategoryForm userId={userId} onSuccess={handleUpdate} />
        
        <TransactionForm 
            userId={userId} 
            onSuccess={handleUpdate}
            transactionToEdit={transactionToEdit}
            setTransactionToEdit={setTransactionToEdit}
            categoriesRefreshKey={updateKey}
        />
      </Grid>

      <CategoryManager userId={userId} refreshKey={updateKey} onCategoriesChange={handleUpdate} />

      <TransactionList 
          userId={userId} 
          month={selectedMonth}
          year={selectedYear}
          updateTrigger={updateKey} 
          onDeleteSuccess={handleUpdate}
          onEditClick={setTransactionToEdit} 
      />
    </AppContainer>
  );
}

export default App;