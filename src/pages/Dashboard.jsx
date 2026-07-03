import { useState,useEffect } from "react";
import SummaryCard from "../components/SummaryCard";
import TransactionItem from "../components/TransactionItem";
import AddTransactionForm from "../components/AddTransactionForm";
import transactionsData from "../data/transactions";

function Dashboard() {
  const [transactions, setTransactions] = useState(() => {
    const savedTransactions = localStorage.getItem("transactions");

  return savedTransactions
    ? JSON.parse(savedTransactions)
    : transactionsData;
});

const[search,setSearch]=useState("");
const[filter,setFilter]=useState("All");
const income = transactions
  .filter((transaction) => transaction.type === "Income")
  .reduce((total, transaction) => total + transaction.amount, 0);

const expense = transactions
  .filter((transaction) => transaction.type === "Expense")
  .reduce((total, transaction) => total + transaction.amount, 0);

const balance = income - expense;
const filteredTransactions = transactions.filter((transaction) => {
  const matchesSearch = transaction.title
    .toLowerCase()
    .includes(search.toLowerCase());

  const matchesFilter =
    filter === "All" || transaction.type === filter;

  return matchesSearch && matchesFilter;
});

useEffect(() => {
  localStorage.setItem(
    "transactions",
    JSON.stringify(transactions)
  );
}, [transactions]);
  const addTransaction = (newTransaction) => {
    setTransactions([...transactions, newTransaction]);
  };
  const deleteTransaction = (id) => {
  setTransactions(
    transactions.filter((transaction) => transaction.id !== id)
  );
};

  return (
    <div className="dashboard">
      <h1>Dashboard</h1>

      <div className="cards">
       <SummaryCard title="💰 Balance" amount={`₹${balance}`} />
<SummaryCard title="🟢 Income" amount={`₹${income}`} />
<SummaryCard title="🔴 Expense" amount={`₹${expense}`} />
      </div>

      <h2>Recent Transactions</h2>
      <input
  type="text"
  placeholder="🔍 Search transaction..."
  value={search}
  onChange={(e) => setSearch(e.target.value)}
/>
<select
  value={filter}
  onChange={(e) => setFilter(e.target.value)}
>
  <option value="All">All</option>
  <option value="Income">Income</option>
  <option value="Expense">Expense</option>
</select>

      <div className="transactions">
        {filteredTransactions.map((transaction) => (
          <TransactionItem
            key={transaction.id}
            id={transaction.id}
            title={transaction.title}
            amount={transaction.amount}
            deleteTransaction={deleteTransaction}
          />
        ))}
      </div>

      <AddTransactionForm addTransaction={addTransaction} />
    </div>
  );
}

export default Dashboard;