import { useEffect, useState } from "react";
import Header from "./components/Header";
import WalletCard from "./components/WalletCard";
import ExpenseList from "./components/ExpenseList";
import ExpenseCharts from "./components/ExpenseCharts";
import IncomeModal from "./components/IncomeModal";
import ExpenseForm from "./components/ExpenseForm";

function App() {
  // --------------------------------
  // STATE
  // --------------------------------

  const [walletBalance, setWalletBalance] = useState(() => {
    const savedWallet = localStorage.getItem("walletBalance");

    return savedWallet !== null ? Number(savedWallet) : 5000;
  });

  const [expenses, setExpenses] = useState(() => {
    const savedExpenses = localStorage.getItem("expenses");

    return savedExpenses ? JSON.parse(savedExpenses) : [];
  });

  const [showIncomeModal, setShowIncomeModal] = useState(false);

  const [showExpenseModal, setShowExpenseModal] = useState(false);

  const [editingExpense, setEditingExpense] = useState(null);

  // --------------------------------
  // LOCAL STORAGE
  // --------------------------------

  useEffect(() => {
    localStorage.setItem("walletBalance", walletBalance);
  }, [walletBalance]);

  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);

  // --------------------------------
  // ADD INCOME
  // --------------------------------

  const handleAddIncome = (amount) => {
    if (!amount || amount <= 0) {
      alert("Please enter a valid income amount.");
      return;
    }

    setWalletBalance((previousBalance) => {
      return previousBalance + Number(amount);
    });

    setShowIncomeModal(false);
  };

  // --------------------------------
  // ADD EXPENSE
  // --------------------------------

  const handleAddExpense = (expenseData) => {
    const amount = Number(expenseData.amount);

    // Check wallet balance
    if (amount > walletBalance) {
      alert("Insufficient wallet balance!");
      return false;
    }

    const newExpense = {
      id: Date.now(),
      title: expenseData.title,
      amount: amount,
      category: expenseData.category,
      date: expenseData.date,
    };

    setExpenses((previousExpenses) => [...previousExpenses, newExpense]);

    setWalletBalance((previousBalance) => {
      return previousBalance - amount;
    });

    return true;
  };

  // --------------------------------
  // EDIT EXPENSE
  // --------------------------------

  const handleEditExpense = (updatedExpense) => {
    const oldExpense = expenses.find(
      (expense) => expense.id === updatedExpense.id,
    );

    if (!oldExpense) {
      return false;
    }

    const oldAmount = Number(oldExpense.amount);

    const newAmount = Number(updatedExpense.amount);

    // Amount that will remain after returning old expense
    const availableBalance = walletBalance + oldAmount;

    if (newAmount > availableBalance) {
      alert("Insufficient wallet balance!");
      return false;
    }

    setExpenses((previousExpenses) =>
      previousExpenses.map((expense) =>
        expense.id === updatedExpense.id
          ? {
              ...expense,
              title: updatedExpense.title,
              amount: newAmount,
              category: updatedExpense.category,
              date: updatedExpense.date,
            }
          : expense,
      ),
    );

    // Restore old amount and subtract new amount
    setWalletBalance(availableBalance - newAmount);

    setEditingExpense(null);

    return true;
  };

  // --------------------------------
  // DELETE EXPENSE
  // --------------------------------

  const handleDeleteExpense = (id) => {
    const expenseToDelete = expenses.find((expense) => expense.id === id);

    if (!expenseToDelete) {
      return;
    }

    const confirmed = window.confirm(
      "Are you sure you want to delete this expense?",
    );

    if (!confirmed) {
      return;
    }

    setExpenses((previousExpenses) =>
      previousExpenses.filter((expense) => expense.id !== id),
    );

    // Return expense amount to wallet
    setWalletBalance(
      (previousBalance) => previousBalance + Number(expenseToDelete.amount),
    );
  };

  // --------------------------------
  // OPEN EDIT MODAL
  // --------------------------------

  const openEditModal = (expense) => {
    setEditingExpense(expense);
  };

  // --------------------------------
  // TOTAL EXPENSE
  // --------------------------------

  const totalExpenses = expenses.reduce(
    (total, expense) => total + Number(expense.amount),
    0,
  );

  // --------------------------------
  // RENDER
  // --------------------------------

  return (
    <div className="app">
      <Header />

      {/* ================================
          TOP DASHBOARD
      ================================= */}

      <section className="dashboard">
        {/* Wallet */}
        <WalletCard
          walletBalance={walletBalance}
          totalExpenses={totalExpenses}
          onAddIncome={() => setShowIncomeModal(true)}
          onAddExpense={() => setShowExpenseModal(true)}
        />

        {/* Charts */}
        <ExpenseCharts expenses={expenses} />
      </section>

      {/* ================================
          BOTTOM CONTENT
      ================================= */}

      <section className="content-section">
        {/* Recent Transactions */}

        <div className="recent-section">
          <h2 className="section-title">Recent Transactions</h2>

          <ExpenseList
            expenses={expenses}
            onEdit={openEditModal}
            onDelete={handleDeleteExpense}
          />
        </div>

        {/* Top Expenses */}

        <div className="top-expenses-section">
          <h2 className="section-title">Top Expenses</h2>

          <div className="top-expenses-card">
            <ExpenseCharts expenses={expenses} onlyBarChart={true} />
          </div>
        </div>
      </section>

      {/* ================================
          INCOME MODAL
      ================================= */}

      <IncomeModal
        isOpen={showIncomeModal}
        onClose={() => setShowIncomeModal(false)}
        onAddIncome={handleAddIncome}
      />

      {/* ================================
          EXPENSE MODAL
      ================================= */}

      <ExpenseForm
        isOpen={showExpenseModal}
        onClose={() => setShowExpenseModal(false)}
        onSubmit={handleAddExpense}
      />

      {/* ================================
          EDIT MODAL
      ================================= */}

      <ExpenseForm
        isOpen={Boolean(editingExpense)}
        onClose={() => setEditingExpense(null)}
        onSubmit={handleEditExpense}
        initialData={editingExpense}
        isEditing={true}
      />
    </div>
  );
}

export default App;
