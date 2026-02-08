export default function AddExpenseModal({ isOpen, onClose, onAdd }) {
  if (!isOpen) return null;

  const handleSubmit = (e) => {
  e.preventDefault();
  const form = e.target;

  const payload = {
    type: form.type.value,
    category: form.category.value,
    amount: Number(form.amount.value),
    note: form.note.value,
  };

  onAdd(payload);
};

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
      <div className="bg-slate-950 border border-slate-800 rounded-xl w-full max-w-md p-6">
        <h2 className="text-lg font-semibold mb-4">Add Transaction</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <select name="type" className="w-full bg-slate-900 p-2 rounded border border-slate-700">
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>

          <input
            name="category"
            placeholder="Category"
            className="w-full bg-slate-900 p-2 rounded border border-slate-700"
            required
          />

          <input
            name="amount"
            type="number"
            placeholder="Amount"
            className="w-full bg-slate-900 p-2 rounded border border-slate-700"
            required
          />

          <input
            name="note"
            placeholder="Note (optional)"
            className="w-full bg-slate-900 p-2 rounded border border-slate-700"
          />

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-gray-400 hover:text-white"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-green-500 text-black rounded"
            >
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
