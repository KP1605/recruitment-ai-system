import { useEffect, useState } from "react";

import api from "../api/client";

const statuses = ["New", "Screening", "Interview", "Hired", "Rejected"];

function PipelinePage() {
  const [candidates, setCandidates] = useState([]);
  const [error, setError] = useState("");

  const fetchCandidates = async () => {
    try {
      const response = await api.get("candidates/");
      setCandidates(response.data.results || response.data);
    } catch (err) {
      setError(err.response?.data?.detail || "Failed to load pipeline.");
    }
  };

  useEffect(() => {
    fetchCandidates();
  }, []);

  const handleStatusUpdate = async (candidate, nextStatus) => {
    try {
      await api.patch(`candidates/${candidate.id}/`, { status: nextStatus });
      setCandidates((prev) =>
        prev.map((item) => (item.id === candidate.id ? { ...item, status: nextStatus } : item))
      );
    } catch (err) {
      setError(err.response?.data?.detail || "Failed to update status.");
    }
  };

  return (
    <div className="rounded-xl bg-white border border-slate-200 p-5 shadow-sm">
      <h3 className="text-lg font-semibold mb-4">Candidate Pipeline</h3>
      {error ? <p className="text-sm text-red-600 mb-3">{error}</p> : null}
      <div className="space-y-3">
        {candidates.map((candidate) => (
          <div
            key={candidate.id}
            className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 rounded-md border border-slate-200 px-4 py-3"
          >
            <div>
              <p className="font-medium text-slate-900">
                {candidate.first_name} {candidate.last_name}
              </p>
              <p className="text-sm text-slate-500">
                {candidate.technology} - {candidate.email}
              </p>
            </div>
            <select
              className="rounded-md border border-slate-300 px-3 py-2 text-sm"
              value={candidate.status}
              onChange={(event) => handleStatusUpdate(candidate, event.target.value)}
            >
              {statuses.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </div>
        ))}
      </div>
    </div>
  );
}

export default PipelinePage;
