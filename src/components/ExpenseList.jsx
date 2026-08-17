import {
  MdRestaurant,
  MdMovie,
  MdFlight,
  MdDelete,
  MdEdit,
} from "react-icons/md";

function ExpenseList({ expenses, onEdit, onDelete }) {
  if (expenses.length === 0) {
    return <div className="empty-transactions">No transactions!</div>;
  }

  // Show latest transactions first
  const sortedExpenses = [...expenses].reverse();

  return (
    <div className="expense-list">
      {sortedExpenses.map((expense) => {
        let categoryIcon;

        if (expense.category === "Food") {
          categoryIcon = <MdRestaurant />;
        } else if (expense.category === "Entertainment") {
          categoryIcon = <MdMovie />;
        } else {
          categoryIcon = <MdFlight />;
        }

        return (
          <div className="transaction-card" key={expense.id}>
            {/* Icon */}

            <div className="transaction-icon">{categoryIcon}</div>

            {/* Information */}

            <div className="transaction-info">
              <h3>{expense.title}</h3>

              <p>{expense.date}</p>
            </div>

            {/* Amount */}

            <div className="transaction-amount">₹{expense.amount}</div>

            {/* Edit */}

            <button className="edit-button" onClick={() => onEdit(expense)}>
              <MdEdit />
            </button>

            {/* Delete */}

            <button
              className="delete-button"
              onClick={() => onDelete(expense.id)}
            >
              <MdDelete />
            </button>
          </div>
        );
      })}
    </div>
  );
}

export default ExpenseList;
