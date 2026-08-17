import {
  MdRestaurant,
  MdMovie,
  MdFlight,
  MdDelete,
  MdEdit,
} from "react-icons/md";

function ExpenseCard({ expense, onEdit, onDelete }) {
  // --------------------------------
  // CATEGORY ICON
  // --------------------------------

  const getCategoryIcon = () => {
    switch (expense.category) {
      case "Food":
        return <MdRestaurant />;

      case "Entertainment":
        return <MdMovie />;

      case "Travel":
        return <MdFlight />;

      default:
        return <MdRestaurant />;
    }
  };

  // --------------------------------
  // DELETE
  // --------------------------------

  const handleDelete = () => {
    onDelete(expense.id);
  };

  // --------------------------------
  // EDIT
  // --------------------------------

  const handleEdit = () => {
    onEdit(expense);
  };

  // --------------------------------
  // UI
  // --------------------------------

  return (
    <div className="transaction-card">
      {/* ============================
          CATEGORY ICON
      ============================ */}

      <div className="transaction-icon">{getCategoryIcon()}</div>

      {/* ============================
          EXPENSE INFORMATION
      ============================ */}

      <div className="transaction-info">
        <h3>{expense.title}</h3>

        <p>{expense.date}</p>
      </div>

      {/* ============================
          AMOUNT
      ============================ */}

      <div className="transaction-amount">₹{expense.amount}</div>

      {/* ============================
          DELETE BUTTON
      ============================ */}

      <button
        className="delete-button"
        onClick={handleDelete}
        title="Delete Expense"
      >
        <MdDelete />
      </button>

      {/* ============================
          EDIT BUTTON
      ============================ */}

      <button className="edit-button" onClick={handleEdit} title="Edit Expense">
        <MdEdit />
      </button>
    </div>
  );
}

export default ExpenseCard;
