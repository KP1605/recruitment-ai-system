const statusChoices = ["New", "Screening", "Interview", "Hired", "Rejected"];

const inputStyles =
  "w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none";

function CandidateForm({ formData, onChange, onFileChange, onSubmit, isEditing }) {
  return (
    <form onSubmit={onSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <input
        className={inputStyles}
        name="first_name"
        placeholder="First Name"
        value={formData.first_name}
        onChange={onChange}
        required
      />
      <input
        className={inputStyles}
        name="last_name"
        placeholder="Last Name"
        value={formData.last_name}
        onChange={onChange}
        required
      />
      <input
        className={inputStyles}
        type="email"
        name="email"
        placeholder="Email"
        value={formData.email}
        onChange={onChange}
        required
      />
      <input
        className={inputStyles}
        name="phone"
        placeholder="Phone"
        value={formData.phone}
        onChange={onChange}
        required
      />
      <input
        className={inputStyles}
        name="technology"
        placeholder="Technology"
        value={formData.technology}
        onChange={onChange}
        required
      />
      <input
        className={inputStyles}
        name="visa_status"
        placeholder="Visa Status"
        value={formData.visa_status}
        onChange={onChange}
        required
      />
      <div>
        <label className="mb-1 block text-sm font-medium text-slate-700" htmlFor="experience">
          Experience (in years)
        </label>
        <input
          id="experience"
          className={inputStyles}
          type="number"
          name="experience"
          placeholder="e.g. 3.5"
          value={formData.experience}
          onChange={onChange}
          min="0.1"
          step="0.1"
          required
        />
      </div>
      <select
        className={inputStyles}
        name="status"
        value={formData.status}
        onChange={onChange}
        required
      >
        {statusChoices.map((status) => (
          <option key={status} value={status}>
            {status}
          </option>
        ))}
      </select>
      <div className="md:col-span-2">
        <label className="mb-1 block text-sm font-medium text-slate-700" htmlFor="work_history">
          Work History
        </label>
        <textarea
          id="work_history"
          className={inputStyles}
          name="work_history"
          placeholder="Briefly describe previous roles and projects"
          value={formData.work_history}
          onChange={onChange}
          rows={4}
          required
        />
      </div>
      <input
        className={inputStyles}
        type="file"
        accept=".pdf,.doc,.docx"
        onChange={onFileChange}
        required={!isEditing}
      />
      <button
        type="submit"
        className="md:col-span-2 rounded-md bg-blue-600 text-white py-2 font-medium hover:bg-blue-700"
      >
        {isEditing ? "Update Candidate" : "Add Candidate"}
      </button>
    </form>
  );
}

export default CandidateForm;
