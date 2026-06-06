import { useEffect, useState } from "react";

import api from "../api/client";

const emptyForm = {
  candidate: "",
  client_name: "",
  vendor_name: "",
  billing_amount: "",
  due_date: "",
  payment_status: "Pending",
  invoice_status: "Pending",
  notes: "",
};

const paymentStatusOptions = ["Paid", "Pending"];
const invoiceStatusOptions = ["Sent", "Paid", "Pending"];

function getCandidateDisplayName(candidate) {
  if (!candidate) {
    return "-";
  }

  if (typeof candidate === "string") {
    return candidate;
  }

  const firstName = candidate.first_name || "";
  const lastName = candidate.last_name || "";
  const fullName = `${firstName} ${lastName}`.trim();

  if (fullName) {
    return fullName;
  }

  return candidate.full_name || candidate.name || candidate.email || String(candidate.id || "-");
}

function formatDate(dateValue) {
  if (!dateValue) {
    return "-";
  }

  const date = new Date(dateValue);
  if (Number.isNaN(date.getTime())) {
    return dateValue;
  }

  return date.toLocaleDateString();
}

function PaymentsPage() {
  const [payments, setPayments] = useState([]);
  const [candidates, setCandidates] = useState([]);
  const [formData, setFormData] = useState(emptyForm);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const fetchPayments = async () => {
    const response = await api.get("payments/");
    setPayments(response.data.results || response.data || []);
  };

  const fetchCandidates = async () => {
    const response = await api.get("candidates/");
    setCandidates(response.data.results || response.data || []);
  };

  const loadData = async () => {
    try {
      setError("");
      await Promise.all([fetchPayments(), fetchCandidates()]);
    } catch (err) {
      setError(err.response?.data?.detail || "Failed to load payments data.");
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const resetForm = () => {
    setFormData(emptyForm);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    if (!formData.candidate) {
      setError("Candidate is required.");
      return;
    }

    const billingAmount = Number(formData.billing_amount);
    if (!Number.isFinite(billingAmount) || billingAmount < 0) {
      setError("Billing amount must be a valid positive number.");
      return;
    }

    setIsSubmitting(true);
    try {
      await api.post("payments/", {
        candidate: Number(formData.candidate),
        client_name: formData.client_name.trim(),
        vendor_name: formData.vendor_name.trim(),
        billing_amount: billingAmount,
        due_date: formData.due_date,
        payment_status: formData.payment_status,
        invoice_status: formData.invoice_status,
        notes: formData.notes.trim(),
      });

      resetForm();
      await fetchPayments();
    } catch (err) {
      setError(err.response?.data?.detail || "Failed to create payment.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="rounded-xl bg-white border border-slate-200 p-5 shadow-sm">
        <h3 className="text-lg font-semibold mb-4">Add Payment</h3>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <label className="flex flex-col gap-1">
            <span className="text-sm font-medium text-slate-700">Candidate</span>
            <select
              name="candidate"
              value={formData.candidate}
              onChange={handleInputChange}
              className="rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            >
              <option value="">Select candidate</option>
              {candidates.map((candidate) => (
                <option key={candidate.id} value={candidate.id}>
                  {getCandidateDisplayName(candidate)}
                </option>
              ))}
            </select>
          </label>

          <label className="flex flex-col gap-1">
            <span className="text-sm font-medium text-slate-700">Client Name</span>
            <input
              type="text"
              name="client_name"
              value={formData.client_name}
              onChange={handleInputChange}
              className="rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </label>

          <label className="flex flex-col gap-1">
            <span className="text-sm font-medium text-slate-700">Vendor Name</span>
            <input
              type="text"
              name="vendor_name"
              value={formData.vendor_name}
              onChange={handleInputChange}
              className="rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </label>

          <label className="flex flex-col gap-1">
            <span className="text-sm font-medium text-slate-700">Billing Amount</span>
            <input
              type="number"
              name="billing_amount"
              value={formData.billing_amount}
              onChange={handleInputChange}
              className="rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              min="0"
              step="0.01"
              required
            />
          </label>

          <label className="flex flex-col gap-1">
            <span className="text-sm font-medium text-slate-700">Due Date</span>
            <input
              type="date"
              name="due_date"
              value={formData.due_date}
              onChange={handleInputChange}
              className="rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </label>

          <label className="flex flex-col gap-1">
            <span className="text-sm font-medium text-slate-700">Payment Status</span>
            <select
              name="payment_status"
              value={formData.payment_status}
              onChange={handleInputChange}
              className="rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            >
              {paymentStatusOptions.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </label>

          <label className="flex flex-col gap-1">
            <span className="text-sm font-medium text-slate-700">Invoice Status</span>
            <select
              name="invoice_status"
              value={formData.invoice_status}
              onChange={handleInputChange}
              className="rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            >
              {invoiceStatusOptions.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </label>

          <label className="flex flex-col gap-1 md:col-span-2">
            <span className="text-sm font-medium text-slate-700">Notes (optional)</span>
            <textarea
              name="notes"
              value={formData.notes}
              onChange={handleInputChange}
              rows={3}
              className="rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </label>

          <div className="md:col-span-2 flex items-center gap-3">
            <button
              type="submit"
              disabled={isSubmitting}
              className="rounded-lg bg-blue-600 text-white px-4 py-2 text-sm font-medium hover:bg-blue-700 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {isSubmitting ? "Saving..." : "Add Payment"}
            </button>
            <button
              type="button"
              onClick={resetForm}
              className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              Reset
            </button>
          </div>
        </form>
        {error ? <p className="mt-4 text-sm text-red-600">{error}</p> : null}
      </div>

      <div className="rounded-xl bg-white border border-slate-200 p-5 shadow-sm overflow-x-auto">
        <h3 className="text-lg font-semibold mb-4">Payments</h3>
        <table className="min-w-full text-sm">
          <thead>
            <tr className="text-left border-b border-slate-200">
              <th className="py-2 pr-3">Candidate Name</th>
              <th className="py-2 pr-3">Client Name</th>
              <th className="py-2 pr-3">Vendor Name</th>
              <th className="py-2 pr-3">Billing Amount</th>
              <th className="py-2 pr-3">Due Date</th>
              <th className="py-2 pr-3">Payment Status</th>
              <th className="py-2 pr-3">Invoice Status</th>
            </tr>
          </thead>
          <tbody>
            {payments.length === 0 ? (
              <tr>
                <td className="py-4 text-slate-500" colSpan={7}>
                  No payment records yet.
                </td>
              </tr>
            ) : (
              payments.map((payment) => (
                <tr key={payment.id} className="border-b border-slate-100">
                  <td className="py-2 pr-3">
                    {payment.candidate_name ||
                      getCandidateDisplayName(
                        payment.candidate_detail || payment.candidate_obj || payment.candidate
                      )}
                  </td>
                  <td className="py-2 pr-3">{payment.client_name || "-"}</td>
                  <td className="py-2 pr-3">{payment.vendor_name || "-"}</td>
                  <td className="py-2 pr-3">
                    {payment.billing_amount !== null && payment.billing_amount !== undefined
                      ? Number(payment.billing_amount).toLocaleString()
                      : "-"}
                  </td>
                  <td className="py-2 pr-3">{formatDate(payment.due_date)}</td>
                  <td className="py-2 pr-3">{payment.payment_status || "-"}</td>
                  <td className="py-2 pr-3">{payment.invoice_status || "-"}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default PaymentsPage;
