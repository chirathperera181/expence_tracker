
"use client";

import { useState } from "react";

export default function AddTransaction() {

  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("expense");

  return (
    <main className="min-h-screen bg-gray-100 p-6">

      <h1 className="text-3xl font-bold mb-6">
        Add New Transaction
      </h1>
      <div className="grid grid-cols-2 gap-4 mb-5">

      {/* Transaction Title */}
      <div>
        <label className="block mb-2 font-semibold">
          Transaction Title
        </label>

        <input
          type="text"
          placeholder="e.g. Lunch, Salary"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full p-3 border rounded-lg"
        />
      </div>

      {/* Amount */}
      <div>
        <label className="block mb-2 font-semibold">
          Amount (LKR)
        </label>

        <input
          type="number"
          placeholder="2000"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="w-full p-3 border rounded-lg"
        />
      </div>
      </div>
      {/* Transaction Type */}
      <div className="mb-6">

        <label className="block mb-2 font-semibold">
          Transaction Type
        </label>

        <div className="grid grid-cols-2 gap-4">

          <button
            type="button"
            onClick={() => setType("income")}
            className={`p-3 rounded-lg border ${
              type === "income"
                ? "bg-green-600 text-white"
                : "bg-white"
            }`}
          >
            Income
          </button>

          <button
            type="button"
            onClick={() => setType("expense")}
            className={`p-3 rounded-lg border ${
              type === "expense"
                ? "bg-red-600 text-white"
                : "bg-white"
            }`}
          >
            Expense
          </button>

        </div>
      </div>

      {/* Save Button */}
      <button
        type="button"
        onClick={() => {
          alert(
            `Title: ${title}\nAmount: ${amount}\nType: ${type}`
          );
        }}
        className="w-full bg-blue-600 text-white p-4 rounded-lg hover:bg-blue-700"
      >
        Save Transaction
      </button>

    </main>
  );
}
