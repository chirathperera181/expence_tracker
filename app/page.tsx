
"use client";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-100 p-6">

      {/* Header */}
      <h1 className="text-3xl font-bold mb-6">
        Expense Tracker
      </h1>

      {/* Total Balance */}
      <div className="bg-blue-600 text-white p-6 rounded-xl mb-6">
        <p className="text-sm">TOTAL BALANCE</p>
        <h2 className="text-3xl font-bold">
          Rs. 45,000.00
        </h2>
      </div>

      {/* Income and Expenses */}
      <div className="grid grid-cols-2 gap-4 mb-8">

        <div className="bg-white p-5 rounded-xl shadow">
          <p className="text-green-600">Income</p>
          <h2 className="text-xl font-bold">
            Rs. 60,000
          </h2>
        </div>

        <div className="bg-white p-5 rounded-xl shadow">
          <p className="text-red-600">Expenses</p>
          <h2 className="text-xl font-bold">
            Rs. 15,000
          </h2>
        </div>

      </div>

      {/* Recent Transactions */}
      <h2 className="text-xl font-bold mb-4">
        Recent Transactions
      </h2>

      <div className="bg-white p-4 rounded-xl shadow">

        <div className="flex justify-between mb-4">
          <div>
            <p className="font-semibold">Food</p>
            <p className="text-sm text-gray-500">Expense</p>
          </div>

          <p className="text-red-600 font-semibold">
            - Rs. 2,000
          </p>
        </div>

        <hr className="mb-4" />

        <div className="flex justify-between">
          <div>
            <p className="font-semibold">Salary</p>
            <p className="text-sm text-gray-500">Income</p>
          </div>

          <p className="text-green-600 font-semibold">
            + Rs. 60,000
          </p>
        </div>

      </div>

      {/* Add Transaction Button */}
      <button className="w-full bg-blue-600 text-white p-4 rounded-xl mt-6 hover:bg-blue-700"
        onClick={() => window.location.href = '/add_transaction'}
      >
        + Add New Transaction
      </button>

    </main>
  );
}
