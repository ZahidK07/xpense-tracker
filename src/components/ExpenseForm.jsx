import { useEffect, useState } from "react";
import CustomModal from "./Modal";

const initialForm = {
  title: "",
  price: "",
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

  // Load data when editing
  useEffect(() => {
    if (initialData) {
      setFormData({
        id: initialData.id,
        title: initialData.title,
        price: initialData.price,
        category: initialData.category,
        date: initialData.date,
      });
    } else {
      setFormData(initialForm);
    }
  }, [initialData, isOpen]);

  // Handle input changes
  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  };

  // Submit expense
  const handleSubmit = (event) => {
    event.preventDefault();

    if (!formData.title.trim()) {
      alert("Please enter expense title.");
      return;
    }

    if (!formData.price || Number(formData.price) <= 0) {
      alert("Please enter a valid price.");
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

    const expense = {
      ...formData,
      price: Number(formData.price),
    };

    const success = onSubmit(expense);

    if (success !== false) {
      setFormData(initialForm);
      onClose();
    }
  };

  // Cancel
  const handleCancel = () => {
    setFormData(initialForm);
    onClose();
  };

  return (
    <CustomModal
      isOpen={isOpen}
      onClose={handleCancel}
      className="modal expense-modal"
    >
      <h2>{isEditing ? "Edit Expense" : "Add Expenses"}</h2>

      <form onSubmit={handleSubmit} className="expense-form">
        {/* TITLE */}

        <input
          type="text"
          name="title"
          placeholder="Title"
          value={formData.title}
          onChange={handleChange}
        />

        {/* PRICE */}

        <input
          type="number"
          name="price"
          placeholder="Price"
          value={formData.price}
          onChange={handleChange}
          min="1"
          step="1"
        />

        {/* CATEGORY */}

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

        {/* DATE */}

        <input
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
        />

        {/* SUBMIT */}

        <button type="submit" className="modal-submit">
          {isEditing ? "Update Expense" : "Add Expense"}
        </button>

        {/* CANCEL */}

        <button type="button" className="modal-cancel" onClick={handleCancel}>
          Cancel
        </button>
      </form>
    </CustomModal>
  );
}

export default ExpenseForm;
