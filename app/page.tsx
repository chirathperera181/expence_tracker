
"use client";

import { useEffect,useState } from "react";
import Link from "next/link";
import { Transaction } from "@/types/transaction";

export default function Home() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);

  //Load transactions from local storage when the component mounts
  useEffect(() => {
    const data = localStorage.getItem("transactions");
    if (data) {
      setTransactions(JSON.parse(data));
    }
  }, []);

  //calculate income
  const income = transactions
    .filter((item) => item.type === "income")
    .reduce((total, item) => total + item.amount, 0);

  //calculate expenses
  const expenses = transactions
    .filter((item) => item.type === "expense")
    .reduce((total, item) => total + item.amount, 0);

  //calculate total balance
  const balance = income - expenses;


  function deleteTransaction(id: string) {
    //ask for confirmation
    const confirmDelete = window.confirm("Are you sure you want to delete this transaction?");
    if (!confirmDelete) {
      return;
    }

    const updatedTransactions = transactions.filter((item) => item.id !== id);

    setTransactions(updatedTransactions);
    
    //update local storage
    localStorage.setItem("transactions", JSON.stringify(updatedTransactions));
  }

  return (
    <div className="min-h-screen bg-gray-100 px-4 py-8">
    <main className="mx-auto max-w-3xl">

      {/* Header */}
      <h1 className="text-3xl font-bold mb-6">
        Expense Tracker
      </h1>

    {/* Balance ,income and expenses section */}
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 mb-6">

      {/* Total Balance */}
      <div className="bg-blue-600 text-white p-6 rounded-xl mb-6">
        <p className="text-sm">TOTAL BALANCE</p>
        
        <h2 className="text-3xl font-bold">
          Rs. {balance.toLocaleString("en-LK")}
        </h2>
      </div>

      {/* Income and Expenses */}

        <div className="bg-white p-5 rounded-xl shadow">
          <p className="text-green-600">Income</p>
          <h2 className="text-xl font-bold">
            Rs. {income.toLocaleString("en-LK")}
          </h2>
        </div>

        <div className="bg-white p-5 rounded-xl shadow">
          <p className="text-red-600">Expenses</p>
          <h2 className="text-xl font-bold">
            Rs. {expenses.toLocaleString("en-LK")}
          </h2>

      </div>
    </div>

      {/* Recent Transactions */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
      <h2 className="text-xl font-bold">
        Recent Transactions
      </h2>

      <div className="bg-white p-4 rounded-xl shadow">
        {transactions.length === 0 ? (
          <p className="text-gray-500 text-center">No transactions yet.</p>
        ) : (
          transactions.slice().reverse().map((item)=> (
            <div key={item.id} className="flex justify-between py-3 boder-b">
              <div>
                <p className="font-semibold">{item.title}</p>
                <p className="text-sm text-gray-500">{item.type}-{new Date(item.date).toLocaleDateString()}</p>
              </div>
        <div className="flex items-center gap-3">
              <p className={
                item.type === "income"
                  ? "text-green-600 font-semibold"
                  : "text-red-600 font-semibold"
              }
              >
                {item.type === "income" ? "+" : "-"}
                {" "}Rs. {item.amount.toLocaleString("en-LK")}
              </p>
              <button
                onClick={() => deleteTransaction(item.id)}
                className="text-red-600 hover:text-red-800"
              >
                Delete
              </button>
          </div>
            </div>

          ))

        )}

      </div>
      </div>

      {/* Add Transaction */}
      <Link href="/add_transaction">
        <button className="w-full bg-blue-600 text-white p-4 rounded-xl mt-6 hover:bg-blue-700">
          + Add New Transaction
        </button>
      </Link>

    </main>
  </div>
  );
}
