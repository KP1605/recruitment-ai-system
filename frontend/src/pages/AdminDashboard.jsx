import { useEffect, useMemo, useState } from "react";

import api from "../api/client";

const summaryDefaults = {
  total_candidates: 0,
  hired_candidates: 0,
  rejected_candidates: 0,
  interview_candidates: 0,
  total_payments: 0,
  pending_payments: 0,
  total_interviews: 0,
  total_call_logs: 0,
};

function formatDate(value) {
  if (!value) {
    return "-";
  }
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return value;
  }
  return date.toLocaleString();
}

function AdminDashboard() {
  const [summary, setSummary] = useState(summaryDefaults);
  const [candidates, setCandidates] = useState([]);
  const [payments, setPayments] = useState([]);
  const [interviews, setInterviews] = useState([]);
  const [callLogs, setCallLogs] = useState([]);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setError("");
        setIsLoading(true);
        const [
          summaryResponse,
          candidatesResponse,
          paymentsResponse,
          interviewsResponse,
          callLogsResponse,
        ] =
          await Promise.all([
            api.get("admin/summary/"),
            api.get("candidates/"),
            api.get("payments/"),
            api.get("interviews/"),
            api.get("call-logs/"),
          ]);

        setSummary({ ...summaryDefaults, ...(summaryResponse.data || {}) });
        setCandidates(candidatesResponse.data.results || candidatesResponse.data || []);
        setPayments(paymentsResponse.data.results || paymentsResponse.data || []);
        setInterviews(interviewsResponse.data.results || interviewsResponse.data || []);
        setCallLogs(callLogsResponse.data.results || callLogsResponse.data || []);
      } catch (err) {
        setError(err.response?.data?.detail || "Failed to load admin dashboard.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const candidateNameMap = useMemo(
    () =>
      candidates.reduce((acc, candidate) => {
        acc[candidate.id] = `${candidate.first_name} ${candidate.last_name}`.trim();
        return acc;
      }, {}),
    [candidates]
  );

  const getCandidateNameById = (id) => {
    if (!id) {
      return "-";
    }
    return candidateNameMap[id] || `Candidate #${id}`;
  };

  const cards = [
    {
      label: "Total Candidates",
      value: summary.total_candidates,
      className: "bg-gradient-to-br from-blue-50 to-indigo-50 text-blue-700 border-blue-100",
    },
    {
      label: "Hired",
      value: summary.hired_candidates,
      className: "bg-gradient-to-br from-emerald-50 to-green-50 text-emerald-700 border-emerald-100",
    },
    {
      label: "Rejected",
      value: summary.rejected_candidates,
      className: "bg-gradient-to-br from-rose-50 to-red-50 text-rose-700 border-rose-100",
    },
    {
      label: "In Interview",
      value: summary.interview_candidates,
      className: "bg-gradient-to-br from-amber-50 to-yellow-50 text-amber-700 border-amber-100",
    },
    {
      label: "Payments Pending",
      value: summary.pending_payments,
      className: "bg-gradient-to-br from-violet-50 to-purple-50 text-violet-700 border-violet-100",
    },
    {
      label: "Total Interviews",
      value: summary.total_interviews,
      className: "bg-gradient-to-br from-cyan-50 to-sky-50 text-cyan-700 border-cyan-100",
    },
  ];

  return (
    <div className="space-y-6">
      {error ? (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 shadow-sm">
          {error}
        </div>
      ) : null}

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
        {cards.map((card) => (
          <div
            key={card.label}
            className={`rounded-2xl border p-5 shadow-sm hover:shadow-md transition ${card.className}`}
          >
            <p className="text-sm font-medium opacity-90">{card.label}</p>
            <p className="mt-3 text-3xl font-bold">{isLoading ? "-" : card.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 2xl:grid-cols-2 gap-6">
        <section className="rounded-2xl bg-white border border-slate-200 p-5 shadow-sm overflow-x-auto">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-lg font-semibold text-slate-900">Candidates</h3>
            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
              {candidates.length} records
            </span>
          </div>
          <table className="min-w-full text-sm">
            <thead>
              <tr className="text-left border-b border-slate-200 text-slate-600">
                <th className="py-2 pr-3">Name</th>
                <th className="py-2 pr-3">Email</th>
                <th className="py-2 pr-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {candidates.length === 0 ? (
                <tr>
                  <td className="py-4 text-slate-500" colSpan={3}>
                    No candidates found.
                  </td>
                </tr>
              ) : (
                candidates.map((candidate) => (
                  <tr key={candidate.id} className="border-b border-slate-100 hover:bg-slate-50/70">
                    <td className="py-2 pr-3 font-medium text-slate-800">
                      {candidate.first_name} {candidate.last_name}
                    </td>
                    <td className="py-2 pr-3 text-slate-600">{candidate.email}</td>
                    <td className="py-2 pr-3">
                      <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700">
                        {candidate.status}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </section>

        <section className="rounded-2xl bg-white border border-slate-200 p-5 shadow-sm">
          <h3 className="text-lg font-semibold text-slate-900 mb-4">Call Tracking Summary</h3>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
            <p className="text-sm font-medium text-slate-600">Total Call Logs</p>
            <p className="mt-2 text-4xl font-bold text-slate-900">
              {isLoading ? "-" : callLogs.length || summary.total_call_logs}
            </p>
          </div>
        </section>

        <section className="rounded-2xl bg-white border border-slate-200 p-5 shadow-sm overflow-x-auto">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-lg font-semibold text-slate-900">Payments</h3>
            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
              {payments.length} records
            </span>
          </div>
          <table className="min-w-full text-sm">
            <thead>
              <tr className="text-left border-b border-slate-200 text-slate-600">
                <th className="py-2 pr-3">Candidate</th>
                <th className="py-2 pr-3">Amount</th>
                <th className="py-2 pr-3">Payment Status</th>
              </tr>
            </thead>
            <tbody>
              {payments.length === 0 ? (
                <tr>
                  <td className="py-4 text-slate-500" colSpan={3}>
                    No payment records found.
                  </td>
                </tr>
              ) : (
                payments.map((payment) => (
                  <tr key={payment.id} className="border-b border-slate-100 hover:bg-slate-50/70">
                    <td className="py-2 pr-3 font-medium text-slate-800">
                      {payment.candidate_name || getCandidateNameById(payment.candidate)}
                    </td>
                    <td className="py-2 pr-3 text-slate-600">
                      {payment.billing_amount !== null && payment.billing_amount !== undefined
                        ? Number(payment.billing_amount).toLocaleString()
                        : "-"}
                    </td>
                    <td className="py-2 pr-3">
                      <span
                        className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                          payment.payment_status === "Pending"
                            ? "bg-amber-100 text-amber-700"
                            : "bg-emerald-100 text-emerald-700"
                        }`}
                      >
                        {payment.payment_status || "-"}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </section>

        <section className="rounded-2xl bg-white border border-slate-200 p-5 shadow-sm overflow-x-auto">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-lg font-semibold text-slate-900">Interviews</h3>
            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
              {interviews.length} records
            </span>
          </div>
          <table className="min-w-full text-sm">
            <thead>
              <tr className="text-left border-b border-slate-200 text-slate-600">
                <th className="py-2 pr-3">Candidate</th>
                <th className="py-2 pr-3">Date</th>
                <th className="py-2 pr-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {interviews.length === 0 ? (
                <tr>
                  <td className="py-4 text-slate-500" colSpan={3}>
                    No interviews found.
                  </td>
                </tr>
              ) : (
                interviews.map((interview) => (
                  <tr key={interview.id} className="border-b border-slate-100 hover:bg-slate-50/70">
                    <td className="py-2 pr-3 font-medium text-slate-800">
                      {getCandidateNameById(interview.candidate)}
                    </td>
                    <td className="py-2 pr-3 text-slate-600">{formatDate(interview.interview_date)}</td>
                    <td className="py-2 pr-3">
                      <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700">
                        {interview.status || "-"}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </section>
      </div>
    </div>
  );
}

export default AdminDashboard;
