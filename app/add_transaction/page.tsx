
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {Transaction} from "@/types/transaction";


export default function AddTransaction() {

  const router = useRouter();
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState<"income" | "expense">("expense");

  function saveTransaction() {

    //chech input validation
    if(!title.trim() || Number(amount) <= 0) {
      alert("Please fill with valid information.");
      return;
    }

    //create a new transaction object
    const newTransaction: Transaction = {
      id: Date.now().toString(),
      title: title.trim(),
      amount: Number(amount),
      type: type,
      date: new Date().toISOString().split("T")[0],
    };


    //get existing transactions from local storage
    const existingData = localStorage.getItem("transactions");

    const transactions: Transaction[] = existingData ? JSON.parse(existingData) : [];

    //add the new transaction to the existing transactions
    transactions.push(newTransaction);

    //save the updated transactions back to local storage
    localStorage.setItem("transactions", JSON.stringify(transactions));

    //redirect to home page
    router.push("/");


  }

  

  return (
  <div className="min-h-screen bg-gray-100 px-4 py-8">
  <main className="mx-auto max-w-md">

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
        onClick={saveTransaction}
        className="w-full rounded-lg bg-blue-600 px-4 py-3 text-white"
      >
        Save Transaction
      </button>

    </main>
    </div>
  );
}
