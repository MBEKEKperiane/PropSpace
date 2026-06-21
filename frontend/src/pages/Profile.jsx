import { useState } from 'react';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import InputField from '../components/InputField';

export default function Profile() {
  const { user, updateUserInPlace } = useAuth();

  const [profileForm, setProfileForm] = useState({
    profileName: user?.profileName || '',
    phone: user?.phone || '',
    avatarUrl: user?.avatarUrl || '',
  });
  const [profileStatus, setProfileStatus] = useState({ saving: false, message: '', error: '' });

  const [passwordForm, setPasswordForm] = useState({ currentPassword: '', newPassword: '', confirm: '' });
  const [passwordStatus, setPasswordStatus] = useState({ saving: false, message: '', error: '' });

  async function handleProfileSubmit(e) {
    e.preventDefault();
    setProfileStatus({ saving: true, message: '', error: '' });
    try {
      const res = await api.patch('/users/me', profileForm);
      updateUserInPlace(res.data.user);
      setProfileStatus({ saving: false, message: 'Profile updated.', error: '' });
    } catch (err) {
      setProfileStatus({
        saving: false,
        message: '',
        error: err.response?.data?.message || 'Could not update profile.',
      });
    }
  }

  async function handlePasswordSubmit(e) {
    e.preventDefault();
    setPasswordStatus({ saving: false, message: '', error: '' });

    if (passwordForm.newPassword.length < 6) {
      setPasswordStatus({ saving: false, message: '', error: 'New password must be at least 6 characters' });
      return;
    }
    if (passwordForm.newPassword !== passwordForm.confirm) {
      setPasswordStatus({ saving: false, message: '', error: 'New passwords do not match' });
      return;
    }

    setPasswordStatus({ saving: true, message: '', error: '' });
    try {
      await api.patch('/users/me/password', {
        currentPassword: passwordForm.currentPassword,
        newPassword: passwordForm.newPassword,
      });
      setPasswordForm({ currentPassword: '', newPassword: '', confirm: '' });
      setPasswordStatus({ saving: false, message: 'Password updated.', error: '' });
    } catch (err) {
      setPasswordStatus({
        saving: false,
        message: '',
        error: err.response?.data?.message || 'Could not update password.',
      });
    }
  }

  return (
    <div className="mx-auto max-w-xl px-6 py-12">
      <h1 className="font-display text-2xl font-700 text-ink">Profile</h1>
      <p className="mt-1 text-sm text-ink/50">Manage your account details and security.</p>

      <section className="mt-8 border border-line bg-surface p-6">
        <h2 className="font-display text-sm font-600 uppercase tracking-wide text-ink/60">
          Account details
        </h2>
        <form onSubmit={handleProfileSubmit} className="mt-4 space-y-4">
          <InputField
            label="Display name"
            value={profileForm.profileName}
            onChange={(e) => setProfileForm({ ...profileForm, profileName: e.target.value })}
          />
          <InputField
            label="Phone number"
            value={profileForm.phone}
            onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })}
          />
          <InputField
            label="Avatar URL"
            value={profileForm.avatarUrl}
            onChange={(e) => setProfileForm({ ...profileForm, avatarUrl: e.target.value })}
            placeholder="https://..."
          />

          {profileStatus.error && <p className="text-sm text-danger">{profileStatus.error}</p>}
          {profileStatus.message && <p className="text-sm text-success">{profileStatus.message}</p>}

          <button
            type="submit"
            disabled={profileStatus.saving}
            className="bg-signal px-4 py-2 text-sm font-medium text-white hover:bg-signal/90 disabled:opacity-50"
          >
            {profileStatus.saving ? 'Saving...' : 'Save changes'}
          </button>
        </form>
      </section>

      <section className="mt-6 border border-line bg-surface p-6">
        <h2 className="font-display text-sm font-600 uppercase tracking-wide text-ink/60">
          Change password
        </h2>
        <form onSubmit={handlePasswordSubmit} className="mt-4 space-y-4">
          <InputField
            label="Current password"
            type="password"
            value={passwordForm.currentPassword}
            onChange={(e) => setPasswordForm({ ...passwordForm, currentPassword: e.target.value })}
          />
          <InputField
            label="New password"
            type="password"
            value={passwordForm.newPassword}
            onChange={(e) => setPasswordForm({ ...passwordForm, newPassword: e.target.value })}
          />
          <InputField
            label="Confirm new password"
            type="password"
            value={passwordForm.confirm}
            onChange={(e) => setPasswordForm({ ...passwordForm, confirm: e.target.value })}
          />

          {passwordStatus.error && <p className="text-sm text-danger">{passwordStatus.error}</p>}
          {passwordStatus.message && <p className="text-sm text-success">{passwordStatus.message}</p>}

          <button
            type="submit"
            disabled={passwordStatus.saving}
            className="border border-line px-4 py-2 text-sm font-medium text-ink hover:border-signal hover:text-signal disabled:opacity-50"
          >
            {passwordStatus.saving ? 'Updating...' : 'Update password'}
          </button>
        </form>
      </section>
    </div>
  );
}
