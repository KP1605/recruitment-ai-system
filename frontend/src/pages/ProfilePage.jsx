import { useEffect, useState } from "react";

import api from "../api/client";

const emptyProfile = {
  first_name: "",
  last_name: "",
  email: "",
  phone: "",
  role: "",
};

const emptyPasswordForm = {
  old_password: "",
  new_password: "",
  confirm_password: "",
};

function ProfilePage() {
  const [profile, setProfile] = useState(emptyProfile);
  const [passwordForm, setPasswordForm] = useState(emptyPasswordForm);
  const [loading, setLoading] = useState(true);
  const [profileSaving, setProfileSaving] = useState(false);
  const [passwordSaving, setPasswordSaving] = useState(false);
  const [profileMessage, setProfileMessage] = useState("");
  const [passwordMessage, setPasswordMessage] = useState("");
  const [error, setError] = useState("");

  const fetchProfile = async () => {
    setLoading(true);
    try {
      const response = await api.get("auth/profile/");
      setProfile(response.data || emptyProfile);
      setError("");
    } catch (err) {
      setError(err.response?.data?.detail || "Failed to load profile.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  const handleProfileChange = (event) => {
    const { name, value } = event.target;
    setProfile((prev) => ({ ...prev, [name]: value }));
  };

  const handlePasswordChange = (event) => {
    const { name, value } = event.target;
    setPasswordForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleProfileSubmit = async (event) => {
    event.preventDefault();
    setProfileMessage("");
    setError("");
    setProfileSaving(true);
    try {
      const response = await api.put("auth/profile/", {
        first_name: profile.first_name,
        last_name: profile.last_name,
        phone: profile.phone,
      });
      setProfile(response.data);
      setProfileMessage("Profile updated successfully.");
    } catch (err) {
      setError(err.response?.data?.detail || "Failed to update profile.");
    } finally {
      setProfileSaving(false);
    }
  };

  const handlePasswordSubmit = async (event) => {
    event.preventDefault();
    setPasswordMessage("");
    setError("");

    if (passwordForm.new_password !== passwordForm.confirm_password) {
      setError("New password and confirm password must match.");
      return;
    }

    setPasswordSaving(true);
    try {
      const response = await api.post("auth/change-password/", {
        old_password: passwordForm.old_password,
        new_password: passwordForm.new_password,
      });
      setPasswordForm(emptyPasswordForm);
      setPasswordMessage(response.data?.detail || "Password changed successfully.");
    } catch (err) {
      const detail =
        err.response?.data?.old_password?.[0] ||
        err.response?.data?.new_password?.[0] ||
        err.response?.data?.detail ||
        "Failed to change password.";
      setError(detail);
    } finally {
      setPasswordSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      {error ? (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      ) : null}

      <div className="rounded-2xl bg-white border border-slate-200 p-6 shadow-sm">
        <h3 className="text-lg font-semibold text-slate-900 mb-4">Profile Information</h3>
        {loading ? (
          <p className="text-sm text-slate-500">Loading profile...</p>
        ) : (
          <form onSubmit={handleProfileSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="md:col-span-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3">
              <p className="text-sm text-slate-500">Full Name</p>
              <p className="text-lg font-semibold text-slate-900">
                {profile.first_name} {profile.last_name}
              </p>
            </div>
            <label className="flex flex-col gap-1">
              <span className="text-sm font-medium text-slate-700">First Name</span>
              <input
                type="text"
                name="first_name"
                value={profile.first_name}
                onChange={handleProfileChange}
                className="rounded-md border border-slate-300 px-3 py-2 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 focus:outline-none"
                required
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="text-sm font-medium text-slate-700">Last Name</span>
              <input
                type="text"
                name="last_name"
                value={profile.last_name}
                onChange={handleProfileChange}
                className="rounded-md border border-slate-300 px-3 py-2 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 focus:outline-none"
                required
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="text-sm font-medium text-slate-700">Email</span>
              <input
                type="email"
                value={profile.email}
                className="rounded-md border border-slate-200 bg-slate-50 px-3 py-2 text-slate-500"
                readOnly
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="text-sm font-medium text-slate-700">Role</span>
              <input
                type="text"
                value={profile.role}
                className="rounded-md border border-slate-200 bg-slate-50 px-3 py-2 text-slate-500"
                readOnly
              />
            </label>
            <label className="flex flex-col gap-1 md:col-span-2">
              <span className="text-sm font-medium text-slate-700">Phone</span>
              <input
                type="text"
                name="phone"
                value={profile.phone}
                onChange={handleProfileChange}
                className="rounded-md border border-slate-300 px-3 py-2 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 focus:outline-none"
                required
              />
            </label>
            <div className="md:col-span-2 flex items-center gap-3">
              <button
                type="submit"
                disabled={profileSaving}
                className="rounded-md bg-blue-600 text-white px-4 py-2 text-sm font-medium hover:bg-blue-700 disabled:opacity-70"
              >
                {profileSaving ? "Saving..." : "Save Changes"}
              </button>
              {profileMessage ? <p className="text-sm text-emerald-700">{profileMessage}</p> : null}
            </div>
          </form>
        )}
      </div>

      <div className="rounded-2xl bg-white border border-slate-200 p-6 shadow-sm">
        <h3 className="text-lg font-semibold text-slate-900 mb-4">Change Password</h3>
        <form onSubmit={handlePasswordSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <label className="flex flex-col gap-1">
            <span className="text-sm font-medium text-slate-700">Old Password</span>
            <input
              type="password"
              name="old_password"
              value={passwordForm.old_password}
              onChange={handlePasswordChange}
              className="rounded-md border border-slate-300 px-3 py-2 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 focus:outline-none"
              required
            />
          </label>
          <label className="flex flex-col gap-1">
            <span className="text-sm font-medium text-slate-700">New Password</span>
            <input
              type="password"
              name="new_password"
              value={passwordForm.new_password}
              onChange={handlePasswordChange}
              className="rounded-md border border-slate-300 px-3 py-2 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 focus:outline-none"
              required
            />
          </label>
          <label className="flex flex-col gap-1">
            <span className="text-sm font-medium text-slate-700">Confirm Password</span>
            <input
              type="password"
              name="confirm_password"
              value={passwordForm.confirm_password}
              onChange={handlePasswordChange}
              className="rounded-md border border-slate-300 px-3 py-2 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 focus:outline-none"
              required
            />
          </label>
          <div className="md:col-span-2 flex items-center gap-3">
            <button
              type="submit"
              disabled={passwordSaving}
              className="rounded-md bg-slate-900 text-white px-4 py-2 text-sm font-medium hover:bg-slate-800 disabled:opacity-70"
            >
              {passwordSaving ? "Updating..." : "Change Password"}
            </button>
            {passwordMessage ? <p className="text-sm text-emerald-700">{passwordMessage}</p> : null}
          </div>
        </form>
      </div>
    </div>
  );
}

export default ProfilePage;
