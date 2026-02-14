import { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { BalanceCard } from './components/BalanceCard';
import { BudgetCard } from './components/BudgetCard';
import { AddTransactionForm } from './components/AddTransactionForm';
import { TransactionList } from './components/TransactionList';
import { ExpensesChart } from './components/ExpensesChart';
import { Filter } from 'lucide-react';
import { Toaster, toast } from 'sonner';

function App() {
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem('expenses');
    return saved ? JSON.parse(saved) : [];
  });

  const [filterMonth, setFilterMonth] = useState(new Date().toISOString().slice(0, 7)); // YYYY-MM
  const [editingTransaction, setEditingTransaction] = useState(null);

  useEffect(() => {
    localStorage.setItem('expenses', JSON.stringify(transactions));
  }, [transactions]);

  const addTransaction = (transaction) => {
    setTransactions([transaction, ...transactions]);
    const action = transaction.type === 'income' ? 'Income added' : 'Expense added';
    toast.success(`${action} successfully`);
  };

  const updateTransaction = (updatedTransaction) => {
    setTransactions(transactions.map(t => t.id === updatedTransaction.id ? updatedTransaction : t));
    setEditingTransaction(null);
    toast.info('Transaction updated');
  };

  const deleteTransaction = (id) => {
    if (window.confirm('Are you sure you want to delete this transaction?')) {
      setTransactions(transactions.filter(t => t.id !== id));
      toast.error('Transaction deleted');
    }
  };

  const handleExportCSV = () => {
    const headers = ['Type,Title,Amount,Category,Date'];
    const csvContent = transactions.map(t =>
      `${t.type || 'expense'},"${t.title}",${t.amount},${t.category},${t.date}`
    ).join('\n');

    const blob = new Blob([headers + '\n' + csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `expenses_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast.success('CSV Export downloaded');
  };

  const filteredTransactions = transactions.filter(t => t.date.startsWith(filterMonth));

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-200 font-sans selection:bg-blue-100 selection:text-blue-900 dark:selection:bg-blue-900/30 dark:selection:text-blue-100">
      <Toaster position="top-center" richColors />
      <Header onExport={handleExportCSV} />

      <main className="container mx-auto px-4 py-8 space-y-6 max-w-7xl">

        {/* Controls Row */}
        <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
          <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-100 hidden sm:block">Dashboard</h2>
          <div className="flex w-full sm:w-auto items-center gap-2 bg-white dark:bg-gray-800 p-2 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 ml-auto">
            <Filter className="h-4 w-4 text-gray-500" />
            <input
              type="month"
              value={filterMonth}
              onChange={(e) => setFilterMonth(e.target.value)}
              className="bg-transparent text-sm font-medium text-gray-700 dark:text-gray-300 focus:outline-none w-full"
            />
          </div>
        </div>

        {/* Balance Overview */}
        <BalanceCard transactions={filteredTransactions} />

        <div className="grid gap-6 md:grid-cols-12">
          {/* Sidebar - Controls */}
          <div className="md:col-span-5 lg:col-span-4 space-y-6">
            <BudgetCard transactions={filteredTransactions} />
            <AddTransactionForm
              onAddTransaction={addTransaction}
              editData={editingTransaction}
              onUpdateTransaction={updateTransaction}
              onCancelEdit={() => setEditingTransaction(null)}
            />
          </div>

          {/* Main Content - Visualization & History */}
          <div className="md:col-span-7 lg:col-span-8 space-y-6">
            <ExpensesChart transactions={filteredTransactions} />
            <TransactionList
              transactions={filteredTransactions}
              onDeleteTransaction={deleteTransaction}
              onEditTransaction={setEditingTransaction}
            />
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
