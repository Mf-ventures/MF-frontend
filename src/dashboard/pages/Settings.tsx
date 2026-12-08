import { useState } from "react";
import type { FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { PageHeader } from "@/dashboard/components";
import { Button } from "@/components/ui";
import { useDashboardSession } from "@/dashboard/state/DashboardProvider";
import { dashboardPath } from "@/dashboard/state/paths";
import { ROLE_LABEL } from "@/dashboard/data/labels";
import { changePassword } from "@/dashboard/api/auth";
import { getErrorMessage } from "@/dashboard/state/DashboardProvider";

export default function Settings() {
  const navigate = useNavigate();
  const { user, logout } = useDashboardSession();
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [passwordSuccess, setPasswordSuccess] = useState(false);
  const [changingPassword, setChangingPassword] = useState(false);
  if (!user) return null;

  function handleSignOut() {
    logout();
    navigate(dashboardPath("login"));
  }

  async function handleChangePassword(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPasswordError(null);
    setPasswordSuccess(false);

    if (newPassword.length < 8) {
      setPasswordError("New password must be at least 8 characters.");
      return;
    }
    if (newPassword !== confirmPassword) {
      setPasswordError("New password and confirmation don't match.");
      return;
    }

    setChangingPassword(true);
    try {
      await changePassword(currentPassword, newPassword);
      setPasswordSuccess(true);
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (err) {
      setPasswordError(getErrorMessage(err));
    } finally {
      setChangingPassword(false);
    }
  }

  return (
    <div className="max-w-2xl space-y-8">
      <PageHeader title="Settings" description="Account details." />

      <section className="rounded-lg border border-black/5 bg-white p-5 shadow-sm">
        <h2 className="text-sm font-semibold text-ink">Profile</h2>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <ReadOnlyField label="Full Name" value={user.fullName} />
          <ReadOnlyField label="Email" value={user.email} />
          <ReadOnlyField label="Role" value={ROLE_LABEL[user.role]} />
          <ReadOnlyField label="Site" value={user.site ?? "—"} />
        </div>
      </section>

      <section className="rounded-lg border border-black/5 bg-white p-5 shadow-sm">
        <h2 className="text-sm font-semibold text-ink">Change Password</h2>
        <p className="mt-1 text-sm text-muted">
          Update the password you sign in with.
        </p>

        <form onSubmit={handleChangePassword} className="mt-4 max-w-sm space-y-4">
          <PasswordField
            label="Current Password"
            value={currentPassword}
            onChange={setCurrentPassword}
            autoComplete="current-password"
          />
          <PasswordField
            label="New Password"
            value={newPassword}
            onChange={setNewPassword}
            autoComplete="new-password"
          />
          <PasswordField
            label="Confirm New Password"
            value={confirmPassword}
            onChange={setConfirmPassword}
            autoComplete="new-password"
          />

          {passwordError ? (
            <p className="text-sm font-medium text-red-600">{passwordError}</p>
          ) : null}
          {passwordSuccess ? (
            <p className="text-sm font-medium text-emerald-700">
              Password updated.
            </p>
          ) : null}

          <Button type="submit" size="md" disabled={changingPassword}>
            {changingPassword ? "Updating…" : "Update Password"}
          </Button>
        </form>
      </section>

      {user.role === "admin" && (
        <section className="rounded-lg border border-black/5 bg-white p-5 shadow-sm">
          <h2 className="text-sm font-semibold text-ink">System</h2>
          <p className="mt-2 text-sm text-muted">Create and manage staff accounts and role-based access.</p>
          <Button variant="secondary" className="mt-4 border border-ink/10" onClick={() => navigate(dashboardPath("users"))}>
            Manage Users
          </Button>
        </section>
      )}

      <section className="rounded-lg border border-black/5 bg-white p-5 shadow-sm">
        <h2 className="text-sm font-semibold text-ink">Account</h2>
        <p className="mt-2 text-sm text-muted">Sign out of this device.</p>
        <Button variant="danger" className="mt-4" onClick={handleSignOut}>
          Sign Out
        </Button>
      </section>
    </div>
  );
}

function ReadOnlyField({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs font-medium tracking-wide text-muted uppercase">{label}</p>
      <p className="mt-1 text-sm font-medium text-ink">{value}</p>
    </div>
  );
}

function PasswordField({
  label,
  value,
  onChange,
  autoComplete,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  autoComplete: string;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-medium tracking-wide text-muted uppercase">
        {label}
      </span>
      <input
        type="password"
        required
        value={value}
        onChange={(e) => onChange(e.target.value)}
        autoComplete={autoComplete}
        className="w-full rounded-md border border-black/10 px-3 py-2 text-sm text-ink focus:border-brand-blue focus:outline-none"
      />
    </label>
  );
}
