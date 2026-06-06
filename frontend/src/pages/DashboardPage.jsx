import { useEffect, useState } from "react";

import api from "../api/client";

function DashboardPage() {
  const [stats, setStats] = useState({ total: 0, hired: 0, rejected: 0 });
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await api.get("candidates/");
        const list = response.data.results || response.data;
        setStats({
          total: list.length,
          hired: list.filter((item) => item.status === "Hired").length,
          rejected: list.filter((item) => item.status === "Rejected").length,
        });
      } catch (err) {
        setError(err.response?.data?.detail || "Unable to load dashboard data.");
      }
    };
    fetchStats();
  }, []);

  const cards = [
    { label: "Total Candidates", value: stats.total, color: "bg-blue-100 text-blue-700" },
    { label: "Hired", value: stats.hired, color: "bg-emerald-100 text-emerald-700" },
    { label: "Rejected", value: stats.rejected, color: "bg-red-100 text-red-700" },
  ];

  return (
    <div className="space-y-6">
      {error ? <p className="text-sm text-red-600">{error}</p> : null}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {cards.map((card) => (
          <div key={card.label} className="rounded-xl bg-white border border-slate-200 p-5 shadow-sm">
            <p className="text-sm text-slate-500">{card.label}</p>
            <p className={`mt-3 inline-flex rounded-md px-3 py-1 text-2xl font-bold ${card.color}`}>
              {card.value}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default DashboardPage;
