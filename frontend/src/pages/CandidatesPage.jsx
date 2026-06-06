import { useEffect, useState } from "react";

import api from "../api/client";
import CandidateForm from "../components/CandidateForm";

const emptyForm = {
  first_name: "",
  last_name: "",
  email: "",
  phone: "",
  technology: "",
  visa_status: "",
  experience: "",
  work_history: "",
  status: "New",
};

function CandidatesPage() {
  const [candidates, setCandidates] = useState([]);
  const [formData, setFormData] = useState(emptyForm);
  const [resumeFile, setResumeFile] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");

  const fetchCandidates = async () => {
    try {
      const response = await api.get("candidates/");
      setCandidates(response.data.results || response.data);
    } catch (err) {
      setError(err.response?.data?.detail || "Failed to load candidates.");
    }
  };

  useEffect(() => {
    fetchCandidates();
  }, []);

  const handleInputChange = (event) => {
    setFormData((prev) => ({ ...prev, [event.target.name]: event.target.value }));
  };

  const handleFileChange = (event) => {
    setResumeFile(event.target.files[0] || null);
  };

  const resetForm = () => {
    setFormData(emptyForm);
    setResumeFile(null);
    setEditingId(null);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    const numericExperience = Number(formData.experience);
    if (!Number.isFinite(numericExperience) || numericExperience <= 0) {
      setError("Experience must be a number greater than 0.");
      return;
    }
    if (!formData.work_history.trim()) {
      setError("Work history is required.");
      return;
    }

    try {
      const payload = new FormData();
      Object.entries(formData).forEach(([key, value]) => payload.append(key, value));
      payload.set("experience", String(numericExperience));
      payload.set("work_history", formData.work_history.trim());
      if (resumeFile) {
        payload.append("resume", resumeFile);
      }

      if (editingId) {
        await api.patch(`candidates/${editingId}/`, payload, {
          headers: { "Content-Type": "multipart/form-data" },
        });
      } else {
        await api.post("candidates/", payload, {
          headers: { "Content-Type": "multipart/form-data" },
        });
      }

      resetForm();
      await fetchCandidates();
    } catch (err) {
      setError(err.response?.data?.detail || "Failed to save candidate.");
    }
  };

  const handleEdit = (candidate) => {
    setEditingId(candidate.id);
    setFormData({
      first_name: candidate.first_name,
      last_name: candidate.last_name,
      email: candidate.email,
      phone: candidate.phone,
      technology: candidate.technology,
      visa_status: candidate.visa_status,
        experience: candidate.experience ?? "",
        work_history: candidate.work_history ?? "",
      status: candidate.status,
    });
    setResumeFile(null);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this candidate?")) {
      return;
    }
    try {
      await api.delete(`candidates/${id}/`);
      await fetchCandidates();
    } catch (err) {
      setError(err.response?.data?.detail || "Failed to delete candidate.");
    }
  };

  return (
    <div className="space-y-6">
      <div className="rounded-xl bg-white border border-slate-200 p-5 shadow-sm">
        <h3 className="text-lg font-semibold mb-4">{editingId ? "Edit Candidate" : "Add Candidate"}</h3>
        <CandidateForm
          formData={formData}
          onChange={handleInputChange}
          onFileChange={handleFileChange}
          onSubmit={handleSubmit}
          isEditing={Boolean(editingId)}
        />
        {editingId ? (
          <button
            type="button"
            onClick={resetForm}
            className="mt-3 text-sm text-slate-600 hover:text-slate-900"
          >
            Cancel editing
          </button>
        ) : null}
      </div>

      <div className="rounded-xl bg-white border border-slate-200 p-5 shadow-sm overflow-x-auto">
        <h3 className="text-lg font-semibold mb-4">Candidates</h3>
        {error ? <p className="text-sm text-red-600 mb-3">{error}</p> : null}
        <table className="min-w-full text-sm">
          <thead>
            <tr className="text-left border-b border-slate-200">
              <th className="py-2 pr-3">Name</th>
              <th className="py-2 pr-3">Email</th>
              <th className="py-2 pr-3">Phone</th>
              <th className="py-2 pr-3">Technology</th>
              <th className="py-2 pr-3">Status</th>
              <th className="py-2 pr-3">Resume</th>
              <th className="py-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {candidates.map((candidate) => (
              <tr key={candidate.id} className="border-b border-slate-100">
                <td className="py-2 pr-3">{candidate.first_name} {candidate.last_name}</td>
                <td className="py-2 pr-3">{candidate.email}</td>
                <td className="py-2 pr-3">{candidate.phone}</td>
                <td className="py-2 pr-3">{candidate.technology}</td>
                <td className="py-2 pr-3">{candidate.status}</td>
                <td className="py-2 pr-3">
                  {candidate.resume ? (
                    <a className="text-blue-600 hover:underline" href={candidate.resume} target="_blank" rel="noreferrer">
                      View
                    </a>
                  ) : (
                    "-"
                  )}
                </td>
                <td className="py-2 space-x-2">
                  <button
                    type="button"
                    onClick={() => handleEdit(candidate)}
                    className="rounded bg-amber-500 text-white px-3 py-1 hover:bg-amber-600"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(candidate.id)}
                    className="rounded bg-red-600 text-white px-3 py-1 hover:bg-red-700"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default CandidatesPage;
