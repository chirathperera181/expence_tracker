
"use client";

import { useState } from "react";

export default function SupabaseTestPage() {
  const [status, setStatus] = useState("Not tested");
  const [message, setMessage] = useState("");

  async function testConnection() {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

    if (!url || !key) {
      setStatus("Configuration missing");
      setMessage("Check your .env.local file.");
      return;
    }

    setStatus("Checking...");
    setMessage("");

    try {
      const response = await fetch(`${url}/auth/v1/health`, {
        headers: {
          apikey: key,
        },
      });

      const result = await response.json();

      if (!response.ok) {
        setStatus("Connection error");
        setMessage(result.message || `HTTP ${response.status}`);
        return;
      }

      setStatus("Connected successfully!");
      setMessage(
        `Service: ${result.name}. Version: ${result.version}`
      );
    } catch (error) {
      setStatus("Connection failed");

      setMessage(
        error instanceof Error ? error.message : "Unknown error"
      );
    }
  }

  return (
    <main className="min-h-screen bg-gray-100 p-6">
      <div className="mx-auto max-w-md rounded-xl bg-white p-6 shadow">
        <h1 className="mb-4 text-2xl font-bold">
          Supabase Connection Test
        </h1>

        <button
          onClick={testConnection}
          className="w-full rounded-lg bg-blue-600 p-3 text-white"
        >
          Test Connection
        </button>

        <div className="mt-5">
          <p className="font-semibold">{status}</p>
          <p className="mt-2 text-sm text-gray-600">{message}</p>
        </div>
      </div>
    </main>
  );
}
