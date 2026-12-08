"use client";


import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
export default function LoginPage() {
  const supabase = createClient();
  const router = useRouter();
  
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

    async function handleLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    
    setLoading(true);
    setMessage("");
    
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    
    setLoading(false);
    
    if (error) {
      setMessage(error.message);
      return;
    }
    
    router.push("/");
    router.refresh();
  }

  return (
    <main className="min-h-screen bg-gray-100 flex items-center justify-center ">
      <div>
      <form className="w-full max-w-md space-y-4 rounded-xl bg-white p-10 shadow" onSubmit={handleLogin}>
        <h1 className="text-2xl font-bold">Login</h1>
        <div>
            <label className="block mb-1">Email</label> 
        <input className="border p-2 rounded-lg mb-2 shadow-md"
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        </div>
        <div>
            <label className="block mb-1">Password</label>
        <input className="border p-2 rounded-lg mb-2 shadow-md"
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        </div>
        <button className="bg-blue-500 text-white p-2 w-full rounded-lg shadow-md hover:bg-blue-600"
          type="submit" disabled={loading}>
          {loading ? "Logging in..." : "Login"}
        </button>
        {message && <p className="text-sm text-red-500">{message}</p>}
      </form>

            <p className="text-center text-sm">
             Don't have an account?{" "}
                <a href="/signup" className="text-blue-600">
                    Sign Up
                </a>
            </p>

        </div>
    </main>
  );
}