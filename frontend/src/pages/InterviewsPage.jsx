import { useEffect, useState } from "react";

import api from "../api/client";

const interviewTypes = ["HR", "Technical"];
const interviewStatuses = ["Scheduled", "Completed"];

function InterviewsPage() {
  const [candidates, setCandidates] = useState([]);
  const [interviews, setInterviews] = useState([]);
  const [error, setError] = useState("");
  const [formData, setFormData] = useState({
    candidate: "",
    interview_type: "HR",
    interview_date: "",
    status: "Scheduled",
  });

  const fetchData = async () => {
    try {
      const [candidateResponse, interviewResponse] = await Promise.all([
        api.get("candidates/"),
        api.get("interviews/"),
      ]);
      const candidateList = candidateResponse.data.results || candidateResponse.data;
      const interviewList = interviewResponse.data.results || interviewResponse.data;
      setCandidates(candidateList);
      setInterviews(interviewList);
      if (!formData.candidate && candidateList.length > 0) {
        setFormData((prev) => ({ ...prev, candidate: String(candidateList[0].id) }));
      }
    } catch (err) {
      setError(err.response?.data?.detail || "Failed to load interviews.");
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleChange = (event) => {
    setFormData((prev) => ({ ...prev, [event.target.name]: event.target.value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    try {
      await api.post("interviews/", {
        ...formData,
        candidate: Number(formData.candidate),
      });
      setFormData((prev) => ({ ...prev, interview_date: "", status: "Scheduled" }));
      await fetchData();
    } catch (err) {
      setError(err.response?.data?.detail || "Failed to create interview.");
    }
  };

  const candidateName = (candidateId) => {
    const candidate = candidates.find((item) => item.id === candidateId);
    return candidate ? `${candidate.first_name} ${candidate.last_name}` : `Candidate #${candidateId}`;
  };

  return (
    <div className="space-y-6">
      <div className="rounded-xl bg-white border border-slate-200 p-5 shadow-sm">
        <h3 className="text-lg font-semibold mb-4">Add Interview</h3>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <select
            className="rounded-md border border-slate-300 px-3 py-2"
            name="candidate"
            value={formData.candidate}
            onChange={handleChange}
            required
          >
            <option value="">Select Candidate</option>
            {candidates.map((candidate) => (
              <option key={candidate.id} value={candidate.id}>
                {candidate.first_name} {candidate.last_name}
              </option>
            ))}
          </select>
          <select
            className="rounded-md border border-slate-300 px-3 py-2"
            name="interview_type"
            value={formData.interview_type}
            onChange={handleChange}
          >
            {interviewTypes.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
          <input
            className="rounded-md border border-slate-300 px-3 py-2"
            type="datetime-local"
            name="interview_date"
            value={formData.interview_date}
            onChange={handleChange}
            required
          />
          <select
            className="rounded-md border border-slate-300 px-3 py-2"
            name="status"
            value={formData.status}
            onChange={handleChange}
          >
            {interviewStatuses.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
          <button
            type="submit"
            className="md:col-span-2 rounded-md bg-blue-600 text-white py-2 font-medium hover:bg-blue-700"
          >
            Add Interview
          </button>
        </form>
      </div>

      <div className="rounded-xl bg-white border border-slate-200 p-5 shadow-sm overflow-x-auto">
        <h3 className="text-lg font-semibold mb-4">Interviews</h3>
        {error ? <p className="text-sm text-red-600 mb-3">{error}</p> : null}
        <table className="min-w-full text-sm">
          <thead>
            <tr className="text-left border-b border-slate-200">
              <th className="py-2 pr-3">Candidate</th>
              <th className="py-2 pr-3">Type</th>
              <th className="py-2 pr-3">Date</th>
              <th className="py-2 pr-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {interviews.map((interview) => (
              <tr key={interview.id} className="border-b border-slate-100">
                <td className="py-2 pr-3">{candidateName(interview.candidate)}</td>
                <td className="py-2 pr-3">{interview.interview_type}</td>
                <td className="py-2 pr-3">
                  {new Date(interview.interview_date).toLocaleString()}
                </td>
                <td className="py-2 pr-3">{interview.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default InterviewsPage;
