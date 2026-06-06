import { useEffect, useState } from "react";

import api from "../api/client";

const callStatuses = ["Picked Up", "Not Picked Up"];
const interestStatuses = ["Interested", "Not Interested"];

function CallTrackingPage() {
  const [candidates, setCandidates] = useState([]);
  const [callLogs, setCallLogs] = useState([]);
  const [error, setError] = useState("");
  const [formData, setFormData] = useState({
    candidate: "",
    phone_number: "",
    call_status: "Picked Up",
    candidate_interest: "Interested",
    number_of_calls: 1,
    follow_up_required: false,
    follow_up_date: "",
  });

  const fetchData = async () => {
    try {
      const [candidateResponse, callLogResponse] = await Promise.all([
        api.get("candidates/"),
        api.get("call-logs/"),
      ]);
      const candidateList = candidateResponse.data.results || candidateResponse.data;
      const callLogList = callLogResponse.data.results || callLogResponse.data;
      setCandidates(candidateList);
      setCallLogs(callLogList);

      if (!formData.candidate && candidateList.length > 0) {
        setFormData((prev) => ({ ...prev, candidate: String(candidateList[0].id) }));
      }
    } catch (err) {
      setError(err.response?.data?.detail || "Failed to load call tracking data.");
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
      ...(name === "follow_up_required" && !checked ? { follow_up_date: "" } : {}),
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    if (formData.follow_up_required && !formData.follow_up_date) {
      setError("Follow-up date is required when follow-up is selected.");
      return;
    }

    try {
      await api.post("call-logs/", {
        candidate: Number(formData.candidate),
        phone_number: formData.phone_number,
        call_status: formData.call_status,
        candidate_interest: formData.candidate_interest,
        number_of_calls: Number(formData.number_of_calls),
        follow_up_required: formData.follow_up_required,
        follow_up_date: formData.follow_up_required ? formData.follow_up_date : null,
      });

      setFormData((prev) => ({
        ...prev,
        phone_number: "",
        call_status: "Picked Up",
        candidate_interest: "Interested",
        number_of_calls: 1,
        follow_up_required: false,
        follow_up_date: "",
      }));
      await fetchData();
    } catch (err) {
      setError(err.response?.data?.detail || "Failed to create call log.");
    }
  };

  const getCandidateName = (candidateId) => {
    const candidate = candidates.find((item) => item.id === candidateId);
    return candidate ? `${candidate.first_name} ${candidate.last_name}` : `Candidate #${candidateId}`;
  };

  return (
    <div className="space-y-6">
      <div className="rounded-xl bg-white border border-slate-200 p-5 shadow-sm">
        <h3 className="text-lg font-semibold mb-4">Add Call Log</h3>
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
          <input
            className="rounded-md border border-slate-300 px-3 py-2"
            name="phone_number"
            placeholder="Phone Number"
            value={formData.phone_number}
            onChange={handleChange}
            required
          />
          <select
            className="rounded-md border border-slate-300 px-3 py-2"
            name="call_status"
            value={formData.call_status}
            onChange={handleChange}
            required
          >
            {callStatuses.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
          <select
            className="rounded-md border border-slate-300 px-3 py-2"
            name="candidate_interest"
            value={formData.candidate_interest}
            onChange={handleChange}
            required
          >
            {interestStatuses.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
          <input
            className="rounded-md border border-slate-300 px-3 py-2"
            type="number"
            min="1"
            name="number_of_calls"
            placeholder="Number of Calls"
            value={formData.number_of_calls}
            onChange={handleChange}
            required
          />
          <label className="flex items-center gap-2 rounded-md border border-slate-300 px-3 py-2">
            <input
              type="checkbox"
              name="follow_up_required"
              checked={formData.follow_up_required}
              onChange={handleChange}
            />
            <span className="text-sm text-slate-700">Follow-up required</span>
          </label>
          {formData.follow_up_required ? (
            <input
              className="rounded-md border border-slate-300 px-3 py-2 md:col-span-2"
              type="date"
              name="follow_up_date"
              value={formData.follow_up_date}
              onChange={handleChange}
              required
            />
          ) : null}
          <button
            type="submit"
            className="md:col-span-2 rounded-md bg-blue-600 text-white py-2 font-medium hover:bg-blue-700"
          >
            Add Call Log
          </button>
        </form>
        {error ? <p className="mt-3 text-sm text-red-600">{error}</p> : null}
      </div>

      <div className="rounded-xl bg-white border border-slate-200 p-5 shadow-sm overflow-x-auto">
        <h3 className="text-lg font-semibold mb-4">Call Logs</h3>
        <table className="min-w-full text-sm">
          <thead>
            <tr className="text-left border-b border-slate-200">
              <th className="py-2 pr-3">Candidate Name</th>
              <th className="py-2 pr-3">Phone Number</th>
              <th className="py-2 pr-3">Call Status</th>
              <th className="py-2 pr-3">Interest</th>
              <th className="py-2 pr-3">Number of Calls</th>
              <th className="py-2 pr-3">Follow-up</th>
              <th className="py-2 pr-3">Follow-up Date</th>
            </tr>
          </thead>
          <tbody>
            {callLogs.map((log) => (
              <tr key={log.id} className="border-b border-slate-100">
                <td className="py-2 pr-3">{getCandidateName(log.candidate)}</td>
                <td className="py-2 pr-3">{log.phone_number}</td>
                <td className="py-2 pr-3">{log.call_status}</td>
                <td className="py-2 pr-3">{log.candidate_interest}</td>
                <td className="py-2 pr-3">{log.number_of_calls}</td>
                <td className="py-2 pr-3">{log.follow_up_required ? "Yes" : "No"}</td>
                <td className="py-2 pr-3">{log.follow_up_date || "-"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default CallTrackingPage;
