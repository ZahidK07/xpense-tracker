import { useEffect, useState } from "react";
import Modal from "react-modal";

const initialForm = {
  title: "",
  amount: "",
  category: "",
  date: "",
};

function ExpenseForm({
  isOpen,
  onClose,
  onSubmit,
  initialData = null,
  isEditing = false,
}) {
  const [formData, setFormData] = useState(initialForm);

  // --------------------------------
  // LOAD EDIT DATA
  // --------------------------------

  useEffect(() => {
    if (initialData) {
      setFormData({
        title: initialData.title,
        amount: initialData.amount,
        category: initialData.category,
        date: initialData.date,
        id: initialData.id,
      });
    } else {
      setFormData(initialForm);
    }
  }, [initialData, isOpen]);

  // --------------------------------
  // HANDLE INPUT
  // --------------------------------

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  };

  // --------------------------------
  // SUBMIT
  // --------------------------------

  const handleSubmit = (event) => {
    event.preventDefault();

    // Required field validation

    if (!formData.title.trim()) {
      alert("Please enter expense title.");
      return;
    }

    if (!formData.amount || Number(formData.amount) <= 0) {
      alert("Please enter a valid amount.");
      return;
    }

    if (!formData.category) {
      alert("Please select a category.");
      return;
    }

    if (!formData.date) {
      alert("Please select a date.");
      return;
    }

    const success = onSubmit(formData);

    if (success) {
      setFormData(initialForm);
      onClose();
    }
  };

  // --------------------------------
  // CANCEL
  // --------------------------------

  const handleCancel = () => {
    setFormData(initialForm);
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={handleCancel}
      className="modal expense-modal"
      overlayClassName="modal-overlay"
    >
      <h2>{isEditing ? "Edit Expense" : "Add Expenses"}</h2>

      <form onSubmit={handleSubmit} className="expense-form">
        {/* Title */}

        <input
          type="text"
          name="title"
          placeholder="Title"
          value={formData.title}
          onChange={handleChange}
        />

        {/* Amount */}

        <input
          type="number"
          name="amount"
          placeholder="Price"
          value={formData.amount}
          onChange={handleChange}
          min="0"
        />

        {/* Category */}

        <select
          name="category"
          value={formData.category}
          onChange={handleChange}
        >
          <option value="">Select category</option>

          <option value="Food">Food</option>

          <option value="Entertainment">Entertainment</option>

          <option value="Travel">Travel</option>
        </select>

        {/* Date */}

        <input
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
        />

        {/* Buttons */}

        <button type="submit" className="modal-submit">
          {isEditing ? "Update Expense" : "Add Expense"}
        </button>

        <button type="button" className="modal-cancel" onClick={handleCancel}>
          Cancel
        </button>
      </form>
    </Modal>
  );
}

export default ExpenseForm;
