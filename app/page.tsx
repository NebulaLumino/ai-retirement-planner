"use client";
import { useState } from "react";

export default function Home() {
  const [age, setAge] = useState("");
  const [annualIncome, setAnnualIncome] = useState("");
  const [currentSavings, setCurrentSavings] = useState("");
  const [retirementAge, setRetirementAge] = useState("65");
  const [monthlyExpenses, setMonthlyExpenses] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const generate = async () => {
    if (!age || !annualIncome) { setError("Please enter your age and annual income."); return; }
    setLoading(true);
    setError("");
    setResult("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ inputs: { age, annualIncome, currentSavings, retirementAge, monthlyExpenses } }),
      });
      const data = await res.json();
      if (!res.ok) { setError(data.error || "Something went wrong."); return; }
      setResult(data.result || "");
    } catch { setError("Failed to connect to the planning service."); }
    finally { setLoading(false); }
  };

  const copyResult = () => {
    navigator.clipboard.writeText(result);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-gray-100">
      <header className="border-b border-amber-500/20 bg-gray-900/80 backdrop-blur-md sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-6 py-5 flex items-center gap-3">
          <span className="text-3xl">🏖️</span>
          <div>
            <h1 className="text-xl font-bold text-amber-400">AI Retirement Planner</h1>
            <p className="text-xs text-gray-400">FIRE planning powered by DeepSeek AI</p>
          </div>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-6 py-10">
        <div className="text-center mb-10">
          <h2 className="text-4xl font-extrabold text-white">Plan your dream retirement 🏖️</h2>
          <p className="text-gray-400 text-sm max-w-lg mx-auto mt-2">
            Enter your financial details — get a personalized retirement and FIRE plan with milestones.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-gray-800/60 border border-amber-500/20 rounded-2xl p-6 space-y-5">
            <h3 className="font-bold text-amber-400 text-sm uppercase tracking-wide">Your Financial Profile</h3>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-1.5">🎂 Current Age *</label>
                <input type="number" min="18" max="100" value={age} onChange={(e) => setAge(e.target.value)}
                  placeholder="30"
                  className="w-full rounded-xl border border-gray-700 bg-gray-900 px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-amber-500" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-1.5">🎯 Retirement Age</label>
                <select value={retirementAge} onChange={(e) => setRetirementAge(e.target.value)}
                  className="w-full rounded-xl border border-gray-700 bg-gray-900 px-4 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-amber-500">
                  {["55","60","62","65","67","70","75"].map(a => <option key={a} value={a} className="bg-gray-900">Age {a}</option>)}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1.5">💰 Annual Income ($) *</label>
              <input type="number" min="0" value={annualIncome} onChange={(e) => setAnnualIncome(e.target.value)}
                placeholder="85000"
                className="w-full rounded-xl border border-gray-700 bg-gray-900 px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-amber-500" />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1.5">🏦 Current Retirement Savings ($)</label>
              <input type="number" min="0" value={currentSavings} onChange={(e) => setCurrentSavings(e.target.value)}
                placeholder="50000"
                className="w-full rounded-xl border border-gray-700 bg-gray-900 px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-amber-500" />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1.5">🛒 Est. Monthly Expenses in Retirement ($)</label>
              <input type="number" min="0" value={monthlyExpenses} onChange={(e) => setMonthlyExpenses(e.target.value)}
                placeholder="4000"
                className="w-full rounded-xl border border-gray-700 bg-gray-900 px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-amber-500" />
            </div>

            <button onClick={generate} disabled={loading}
              className="w-full py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-gray-900 font-bold text-sm shadow-lg hover:shadow-amber-500/25 transition-all disabled:opacity-60 flex items-center justify-center gap-2">
              {loading ? <><span className="animate-spin">⚙️</span> Calculating your plan...</> : <>🏖️ Generate Retirement Plan</>}
            </button>
            {error && <div className="bg-red-900/30 border border-red-700 rounded-xl px-4 py-3 text-sm text-red-400">{error}</div>}
          </div>

          <div>
            {result ? (
              <div className="bg-gray-800/60 border border-amber-500/20 rounded-2xl overflow-hidden">
                <div className="bg-gradient-to-r from-amber-500 to-orange-500 px-6 py-4 flex items-center justify-between">
                  <h3 className="text-white font-bold text-sm">🏖️ Your Retirement Plan</h3>
                  <button onClick={copyResult}
                    className="text-xs text-white/90 hover:text-white bg-white/20 hover:bg-white/30 px-3 py-1.5 rounded-lg transition-all">
                    {copied ? "✅ Copied!" : "📋 Copy"}
                  </button>
                </div>
                <div className="px-6 py-5">
                  <pre className="text-gray-300 text-sm whitespace-pre-wrap font-sans leading-relaxed">{result}</pre>
                </div>
              </div>
            ) : (
              <div className="bg-gray-800/60 border border-gray-700 rounded-2xl p-8 text-center h-full flex flex-col justify-center items-center">
                <span className="text-5xl mb-4">🏖️</span>
                <p className="text-base font-medium text-gray-400">No plan yet</p>
                <p className="text-xs text-gray-500 mt-1">Enter your details and click Generate</p>
              </div>
            )}
          </div>
        </div>
        <p className="text-center text-xs text-gray-600 mt-10 pb-4">AI Retirement Planner · {new Date().getFullYear()} · For educational purposes only</p>
      </div>
    </main>
  );
}
