import { useState } from 'react';
import { Toaster } from 'sonner';
import { UserCircle, LogOut, LayoutDashboard, Moon, Sun } from 'lucide-react';
import { ThemeProvider } from 'styled-components';
import { lightTheme, darkTheme } from './styles/themes';
import { AppContainer, Title, TopBar, UserProfile, UserActions, Avatar, ThemeToggle } from './AppStyles';
import CategoryForm from './components/CategoryForm';
import TransactionForm from './components/TransactionForm';
import Dashboard from './components/Dashboard'; 
import TransactionList from './components/TransactionList';
import MonthSelector from './components/MonthSelector';
import CategoryManager from './components/CategoryManager';

function App() {
  const userId = 1; 
  const [isCategoryModalOpen, setIsCategoryModalOpen] = useState(false);
  const [isCategoryManagerOpen, setIsCategoryManagerOpen] = useState(false);

  const [theme, setTheme] = useState(() => {
      const savedTheme = localStorage.getItem('finance_theme');
      return savedTheme ? savedTheme : 'light';
  });

  const toggleTheme = () => {
      const newTheme = theme === 'light' ? 'dark' : 'light';
      setTheme(newTheme);
      localStorage.setItem('finance_theme', newTheme);
  };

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
    <ThemeProvider theme={theme === 'light' ? lightTheme : darkTheme}>
        <AppContainer>
          <Toaster position="top-right" richColors theme={theme} />
          
          <TopBar>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px'}}>
                  <LayoutDashboard color="#007bff" />
                  <Title>💰 Finance Dashboard</Title>
              </div>
              
              <UserActions>
                <ThemeToggle onClick={toggleTheme} title="Alternar tema">
                    {theme === 'light' ? <Moon size={20} /> : <Sun size={20} color="#facc15" />}
                </ThemeToggle>

                <Avatar color="#007bff">
                    <UserCircle size={24} color="#007bff" />
                </Avatar>
                
                <UserProfile>
                    <span>Olá, Usuário 👋</span>
                    <strong>ID: {userId}</strong>
                </UserProfile>
                
                <button title="Sair do sistema" style={{background: 'none', border: 'none', cursor: 'pointer'}}>
                    <LogOut size={18} color="#dc2626" />
                </button>
              </UserActions>
          </TopBar>
          
          <MonthSelector currentDate={currentDate} onMonthChange={setCurrentDate} />

          <Dashboard userId={userId} month={selectedMonth} year={selectedYear} key={`dash-${updateKey}`} />
          
          <div style={{ maxWidth: '800px', margin: '0 auto 24px auto' }}>
              <TransactionForm 
                  userId={userId} 
                  onSuccess={handleUpdate}
                  transactionToEdit={transactionToEdit}
                  setTransactionToEdit={setTransactionToEdit}
                  categoriesRefreshKey={updateKey}
                  onOpenCategoryModal={() => setIsCategoryModalOpen(true)}
                  onOpenCategoryManager={() => setIsCategoryManagerOpen(true)} 
              />
          </div>

          <TransactionList 
              userId={userId} month={selectedMonth} year={selectedYear}
              updateTrigger={updateKey} onDeleteSuccess={handleUpdate} onEditClick={setTransactionToEdit} 
          />

          
          {isCategoryModalOpen && (
              <CategoryForm 
                  userId={userId} 
                  onSuccess={handleUpdate} 
                  onClose={() => setIsCategoryModalOpen(false)} 
              />
          )}

          {isCategoryManagerOpen && (
              <CategoryManager 
                  userId={userId} 
                  refreshKey={updateKey} 
                  onCategoriesChange={handleUpdate}
                  onClose={() => setIsCategoryManagerOpen(false)} 
              />
          )}

        </AppContainer>
    </ThemeProvider>
  );
}

export default App;