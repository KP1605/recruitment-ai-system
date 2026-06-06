import { useEffect, useMemo, useState } from "react";

import api from "../api/client";

const jobSubmissions = [
  {
    id: 1,
    candidate_name: "Arjun Reddy",
    company_name: "TechNova Systems",
    hr_contact: "hr@technova.com",
    job_description: "Senior Python Developer",
    application_date: "2026-04-12",
  },
  {
    id: 2,
    candidate_name: "Priya Nair",
    company_name: "CloudGrid Labs",
    hr_contact: "talent@cloudgrid.io",
    job_description: "React Frontend Engineer",
    application_date: "2026-04-15",
  },
  {
    id: 3,
    candidate_name: "Rahul Verma",
    company_name: "Zenith Data",
    hr_contact: "jobs@zenithdata.ai",
    job_description: "Data Engineer",
    application_date: "2026-04-17",
  },
];

const pipelineStages = ["New", "Screening", "Interview", "Offer", "Hired", "Rejected"];

const emptyRateForm = {
  candidate: "",
  client_name: "",
  confirmed_rate: "",
  confirmation_date: "",
};

function HyderabadPage() {
  const [candidates, setCandidates] = useState([]);
  const [interviews, setInterviews] = useState([]);
  const [rateConfirmations, setRateConfirmations] = useState([]);
  const [rateForm, setRateForm] = useState(emptyRateForm);
  const [error, setError] = useState("");
  const [isSubmittingRate, setIsSubmittingRate] = useState(false);

  const candidateMap = useMemo(
    () =>
      candidates.reduce((acc, candidate) => {
        acc[candidate.id] = `${candidate.first_name} ${candidate.last_name}`;
        return acc;
      }, {}),
    [candidates]
  );

  const fetchData = async () => {
    try {
      setError("");
      const [candidateResponse, interviewResponse, rateResponse] = await Promise.all([
        api.get("candidates/"),
        api.get("interviews/"),
        api.get("rate-confirmations/"),
      ]);

      const candidateList = candidateResponse.data.results || candidateResponse.data || [];
      setCandidates(candidateList);
      setInterviews(interviewResponse.data.results || interviewResponse.data || []);
      setRateConfirmations(rateResponse.data.results || rateResponse.data || []);

      if (!rateForm.candidate && candidateList.length > 0) {
        setRateForm((prev) => ({ ...prev, candidate: String(candidateList[0].id) }));
      }
    } catch (err) {
      setError(err.response?.data?.detail || "Failed to load Hyderabad dashboard data.");
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleRateChange = (event) => {
    const { name, value } = event.target;
    setRateForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleRateSubmit = async (event) => {
    event.preventDefault();
    setError("");

    if (!rateForm.candidate) {
      setError("Please select a candidate for rate confirmation.");
      return;
    }

    const confirmedRate = Number(rateForm.confirmed_rate);
    if (!Number.isFinite(confirmedRate) || confirmedRate <= 0) {
      setError("Confirmed rate must be greater than 0.");
      return;
    }

    setIsSubmittingRate(true);
    try {
      await api.post("rate-confirmations/", {
        candidate: Number(rateForm.candidate),
        client_name: rateForm.client_name.trim(),
        confirmed_rate: confirmedRate,
        confirmation_date: rateForm.confirmation_date,
      });
      setRateForm((prev) => ({
        ...emptyRateForm,
        candidate: prev.candidate,
      }));
      const response = await api.get("rate-confirmations/");
      setRateConfirmations(response.data.results || response.data || []);
    } catch (err) {
      setError(err.response?.data?.detail || "Failed to create rate confirmation.");
    } finally {
      setIsSubmittingRate(false);
    }
  };

  const getCandidateName = (candidateId) => {
    return candidateMap[candidateId] || `Candidate #${candidateId}`;
  };

  return (
    <div className="space-y-6">
      {error ? <p className="text-sm text-red-600">{error}</p> : null}

      <div className="rounded-xl bg-white border border-slate-200 p-5 shadow-sm overflow-x-auto">
        <h3 className="text-lg font-semibold mb-4">Job Submissions</h3>
        <table className="min-w-full text-sm">
          <thead>
            <tr className="text-left border-b border-slate-200">
              <th className="py-2 pr-3">Candidate Name</th>
              <th className="py-2 pr-3">Company Name</th>
              <th className="py-2 pr-3">HR Contact</th>
              <th className="py-2 pr-3">Job Description</th>
              <th className="py-2 pr-3">Application Date</th>
            </tr>
          </thead>
          <tbody>
            {jobSubmissions.map((job) => (
              <tr key={job.id} className="border-b border-slate-100">
                <td className="py-2 pr-3">{job.candidate_name}</td>
                <td className="py-2 pr-3">{job.company_name}</td>
                <td className="py-2 pr-3">{job.hr_contact}</td>
                <td className="py-2 pr-3">{job.job_description}</td>
                <td className="py-2 pr-3">{new Date(job.application_date).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="rounded-xl bg-white border border-slate-200 p-5 shadow-sm">
        <h3 className="text-lg font-semibold mb-4">Rate Confirmation</h3>
        <form onSubmit={handleRateSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <label className="flex flex-col gap-1">
            <span className="text-sm font-medium text-slate-700">Candidate</span>
            <select
              name="candidate"
              value={rateForm.candidate}
              onChange={handleRateChange}
              className="rounded-md border border-slate-300 px-3 py-2"
              required
            >
              <option value="">Select Candidate</option>
              {candidates.map((candidate) => (
                <option key={candidate.id} value={candidate.id}>
                  {candidate.first_name} {candidate.last_name}
                </option>
              ))}
            </select>
          </label>

          <label className="flex flex-col gap-1">
            <span className="text-sm font-medium text-slate-700">Client Name</span>
            <input
              type="text"
              name="client_name"
              value={rateForm.client_name}
              onChange={handleRateChange}
              className="rounded-md border border-slate-300 px-3 py-2"
              required
            />
          </label>

          <label className="flex flex-col gap-1">
            <span className="text-sm font-medium text-slate-700">Confirmed Rate</span>
            <input
              type="number"
              name="confirmed_rate"
              value={rateForm.confirmed_rate}
              onChange={handleRateChange}
              min="0"
              step="0.01"
              className="rounded-md border border-slate-300 px-3 py-2"
              required
            />
          </label>

          <label className="flex flex-col gap-1">
            <span className="text-sm font-medium text-slate-700">Confirmation Date</span>
            <input
              type="date"
              name="confirmation_date"
              value={rateForm.confirmation_date}
              onChange={handleRateChange}
              className="rounded-md border border-slate-300 px-3 py-2"
              required
            />
          </label>

          <button
            type="submit"
            disabled={isSubmittingRate}
            className="md:col-span-2 rounded-md bg-blue-600 text-white py-2 font-medium hover:bg-blue-700 disabled:opacity-60"
          >
            {isSubmittingRate ? "Saving..." : "Add Rate Confirmation"}
          </button>
        </form>

        <div className="mt-5 overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead>
              <tr className="text-left border-b border-slate-200">
                <th className="py-2 pr-3">Candidate Name</th>
                <th className="py-2 pr-3">Client Name</th>
                <th className="py-2 pr-3">Confirmed Rate</th>
                <th className="py-2 pr-3">Confirmation Date</th>
              </tr>
            </thead>
            <tbody>
              {rateConfirmations.length === 0 ? (
                <tr>
                  <td className="py-3 text-slate-500" colSpan={4}>
                    No rate confirmations available.
                  </td>
                </tr>
              ) : (
                rateConfirmations.map((record) => (
                  <tr key={record.id} className="border-b border-slate-100">
                    <td className="py-2 pr-3">{record.candidate_name || getCandidateName(record.candidate)}</td>
                    <td className="py-2 pr-3">{record.client_name}</td>
                    <td className="py-2 pr-3">{Number(record.confirmed_rate).toLocaleString()}</td>
                    <td className="py-2 pr-3">{new Date(record.confirmation_date).toLocaleDateString()}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <div className="rounded-xl bg-white border border-slate-200 p-5 shadow-sm overflow-x-auto">
        <h3 className="text-lg font-semibold mb-4">Interview Tracking</h3>
        <table className="min-w-full text-sm">
          <thead>
            <tr className="text-left border-b border-slate-200">
              <th className="py-2 pr-3">Candidate Name</th>
              <th className="py-2 pr-3">Interview Type</th>
              <th className="py-2 pr-3">Interview Date</th>
              <th className="py-2 pr-3">Interview Status</th>
              <th className="py-2 pr-3">Follow-Up Required</th>
            </tr>
          </thead>
          <tbody>
            {interviews.length === 0 ? (
              <tr>
                <td className="py-3 text-slate-500" colSpan={5}>
                  No interviews available.
                </td>
              </tr>
            ) : (
              interviews.map((interview) => {
                const followUpRequired = interview.status !== "Completed";
                return (
                  <tr key={interview.id} className="border-b border-slate-100">
                    <td className="py-2 pr-3">{getCandidateName(interview.candidate)}</td>
                    <td className="py-2 pr-3">{interview.interview_type}</td>
                    <td className="py-2 pr-3">{new Date(interview.interview_date).toLocaleString()}</td>
                    <td className="py-2 pr-3">{interview.status}</td>
                    <td className="py-2 pr-3">{followUpRequired ? "Yes" : "No"}</td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      <div className="rounded-xl bg-white border border-slate-200 p-5 shadow-sm">
        <h3 className="text-lg font-semibold mb-4">Pipeline Tracking</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {pipelineStages.map((stage) => {
            const stageCandidates = candidates.filter((candidate) => candidate.status === stage);
            return (
              <div key={stage} className="rounded-lg border border-slate-200 p-4 bg-slate-50">
                <h4 className="font-semibold text-slate-800 mb-3">
                  {stage} ({stageCandidates.length})
                </h4>
                {stageCandidates.length === 0 ? (
                  <p className="text-sm text-slate-500">No candidates in this stage.</p>
                ) : (
                  <ul className="space-y-2">
                    {stageCandidates.map((candidate) => (
                      <li key={candidate.id} className="rounded-md bg-white border border-slate-200 px-3 py-2">
                        <p className="font-medium text-slate-800">
                          {candidate.first_name} {candidate.last_name}
                        </p>
                        <p className="text-xs text-slate-500">{candidate.technology}</p>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default HyderabadPage;
