function WalletCard({
  walletBalance,
  totalExpenses,
  onAddIncome,
  onAddExpense,
}) {
  return (
    <div className="wallet-container">
      {/* ================= Wallet ================= */}

      <div className="wallet-card">
        <div className="wallet-content">
          <h2>
            Wallet Balance:
            <span className="balance-value">₹{walletBalance}</span>
          </h2>

          <button className="income-button" onClick={onAddIncome}>
            + Add Income
          </button>
        </div>
      </div>

      {/* ================= Expenses ================= */}

      <div className="wallet-card">
        <div className="wallet-content">
          <h2>
            Expenses:
            <span className="expense-value">₹{totalExpenses}</span>
          </h2>

          <button className="expense-button" onClick={onAddExpense}>
            + Add Expense
          </button>
        </div>
      </div>
    </div>
  );
}

export default WalletCard;
