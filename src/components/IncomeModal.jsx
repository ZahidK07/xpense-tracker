import { useState } from "react";
import CustomModal from "./Modal";

function IncomeModal({ isOpen, onClose, onAddIncome }) {
  const [amount, setAmount] = useState("");

  // Handle input change
  const handleAmountChange = (event) => {
    setAmount(event.target.value);
  };

  // Add income
  const handleSubmit = (event) => {
    event.preventDefault();

    if (amount.trim() === "") {
      alert("Please enter an income amount.");
      return;
    }

    const incomeAmount = Number(amount);

    if (incomeAmount <= 0 || Number.isNaN(incomeAmount)) {
      alert("Please enter a valid income amount.");
      return;
    }

    // Send amount to App.jsx
    onAddIncome(incomeAmount);

    // Clear input
    setAmount("");

    // Close modal
    onClose();
  };

  // Cancel
  const handleCancel = () => {
    setAmount("");
    onClose();
  };

  return (
    <CustomModal isOpen={isOpen} onClose={handleCancel}>
      <h2>Add Balance</h2>

      <form onSubmit={handleSubmit}>
        <div className="modal-row">
          {/* Income Amount */}

          <input
            type="number"
            name="incomeAmount"
            placeholder="Income Amount"
            value={amount}
            onChange={handleAmountChange}
            min="1"
            step="1"
            inputMode="numeric"
            autoFocus
          />

          {/* Add Balance */}

          <button type="submit" className="modal-submit income-submit">
            Add Balance
          </button>

          {/* Cancel */}

          <button type="button" className="modal-cancel" onClick={handleCancel}>
            Cancel
          </button>
        </div>
      </form>
    </CustomModal>
  );
}

export default IncomeModal;
