function TransactionItem({
  id,
  title,
  amount,
  deleteTransaction,
}) {
  return (
    <div className="transaction-item">
      <span>{title}</span>

      <strong>₹{amount}</strong>

      <button onClick={() => deleteTransaction(id)}>
        ❌ Delete
      </button>
    </div>
  );
}

export default TransactionItem;