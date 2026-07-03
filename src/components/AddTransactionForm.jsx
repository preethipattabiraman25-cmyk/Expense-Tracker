import { useState } from "react";

function AddTransactionForm({ addTransaction }) {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Button clicked)");

    if (title.trim() === "" || amount.trim() === "") {
      alert("Please fill all fields");
      return;
    }

    const newTransaction = {
      id: Date.now(),
      title: title,
      amount: Number(amount),
    };

    addTransaction(newTransaction);

    setTitle("");
    setAmount("");
  };

  return (
    <form className="form-container" onSubmit={handleSubmit}>
      <h2>Add Transaction</h2>

      <input
        type="text"
        placeholder="Enter title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        type="number"
        placeholder="Enter amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />

      <button type="submit">Add Transaction</button>
    </form>
  );
}

export default AddTransactionForm;