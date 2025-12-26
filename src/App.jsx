import { useState } from "react";

function App() {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [filter, setFilter] = useState("All");
  const [expenses, setExpenses] = useState([]);

  const addExpense = () => {
    if (!title || !amount || !category) return;

    setExpenses([
      ...expenses,
      {
        title,
        amount: Number(amount),
        category,
      },
    ]);

    setTitle("");
    setAmount("");
    setCategory("");
  };

  const filteredExpenses =
    filter === "All"
      ? expenses
      : expenses.filter((e) => e.category === filter);

  const total = filteredExpenses.reduce(
    (sum, e) => sum + e.amount,
    0
  );

  return (
    <>
      <h2>Personal Expense Tracker</h2>

      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        type="number"
        placeholder="Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />

      <input
        type="text"
        placeholder="Category"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      />

      <button onClick={addExpense}>Add Expense</button>

      <hr />

      <select value={filter} onChange={(e) => setFilter(e.target.value)}>
        <option value="All">All</option>
        <option value="Food">Food</option>
        <option value="Travel">Travel</option>
        <option value="Shopping">Shopping</option>
      </select>

      <h3>Total Spent: ₹{total}</h3>

      {filteredExpenses.length === 0 ? (
        <p>No expenses found</p>
      ) : (
        <ul>
          {filteredExpenses.map((expense, index) => (
            <li key={index}>
              {expense.title} - ₹{expense.amount} ({expense.category})
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

export default App;