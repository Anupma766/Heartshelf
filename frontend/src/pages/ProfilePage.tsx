import { useState } from 'react';
import { userApi } from '@/api/userApi';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/context/ToastContext';
import { useReadingStats } from '@/hooks/useBooks';
import { Button } from '@/components/ui/Button';
import { Input, Textarea, Avatar } from '@/components/ui/FormElements';
import { formatDate, getApiError } from '@/utils';
import { User, Mail, Calendar, Lock } from 'lucide-react';

export default function ProfilePage() {
  const { user, updateUser } = useAuth();
  const { showToast } = useToast();
  const { stats } = useReadingStats();

  const [name,     setName]     = useState(user?.name ?? '');
  const [bio,      setBio]      = useState(user?.bio ?? '');
  const [curPw,    setCurPw]    = useState('');
  const [newPw,    setNewPw]    = useState('');
  const [saving,   setSaving]   = useState(false);
  const [pwSaving, setPwSaving] = useState(false);

  if (!user) return null;

  async function handleProfileSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const { data } = await userApi.updateProfile({ name, bio });
      updateUser(data.data);
      showToast('Profile updated ✓', 'success');
    } catch (err) {
      showToast(getApiError(err), 'error');
    } finally {
      setSaving(false);
    }
  }

  async function handlePasswordSave(e: React.FormEvent) {
    e.preventDefault();
    if (!curPw || !newPw) {
      showToast('Please fill in both password fields.', 'error');
      return;
    }
    if (newPw.length < 8) {
      showToast('New password must be at least 8 characters.', 'error');
      return;
    }
    setPwSaving(true);
    try {
      await userApi.updateProfile({ currentPassword: curPw, newPassword: newPw });
      showToast('Password changed successfully ✓', 'success');
      setCurPw('');
      setNewPw('');
    } catch (err) {
      showToast(getApiError(err), 'error');
    } finally {
      setPwSaving(false);
    }
  }

  return (
    <div className="min-h-screen bg-cream-50 animate-fade-in">
      {/* Profile header */}
      <div className="bg-gradient-to-r from-rose-50 to-pink-50 border-b border-mauve-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="flex flex-col sm:flex-row items-center sm:items-end gap-6">
            <Avatar name={user.name} avatarUrl={user.avatarUrl} size="lg" />
            <div>
              <h1 className="font-display text-3xl font-semibold text-rose-900">{user.name}</h1>
              <p className="text-rose-500 mt-1">{user.email}</p>
              {user.createdAt && (
                <p className="text-sm text-rose-400 mt-0.5 flex items-center gap-1.5">
                  <Calendar size={13} />
                  Member since {formatDate(user.createdAt)}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Left — forms */}
          <div className="md:col-span-2 space-y-6">
            {/* Edit profile */}
            <div className="bg-white border border-mauve-200 rounded-xl p-6">
              <h2 className="font-display text-xl font-semibold text-rose-900 mb-5 flex items-center gap-2">
                <User size={18} className="text-rose-400" /> Edit Profile
              </h2>
              <form onSubmit={handleProfileSave} className="space-y-4">
                <Input
                  label="Display Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                />
                <div>
                  <label className="block text-sm font-medium text-rose-900 mb-1.5">Bio</label>
                  <Textarea
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                    placeholder="Tell us about your reading style…"
                    rows={3}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-rose-900 mb-1.5">Email</label>
                  <div className="px-4 py-3 bg-rose-50 border border-mauve-200 rounded-xl
                                  text-sm text-rose-500 flex items-center gap-2">
                    <Mail size={14} /> {user.email}
                    <span className="ml-auto text-xs text-rose-300">(cannot change)</span>
                  </div>
                </div>
                <Button type="submit" loading={saving}>Save Changes</Button>
              </form>
            </div>

            {/* Change password */}
            <div className="bg-white border border-mauve-200 rounded-xl p-6">
              <h2 className="font-display text-xl font-semibold text-rose-900 mb-5 flex items-center gap-2">
                <Lock size={18} className="text-rose-400" /> Change Password
              </h2>
              <form onSubmit={handlePasswordSave} className="space-y-4">
                <Input
                  label="Current Password"
                  type="password"
                  value={curPw}
                  onChange={(e) => setCurPw(e.target.value)}
                  placeholder="Your current password"
                  autoComplete="current-password"
                />
                <Input
                  label="New Password"
                  type="password"
                  value={newPw}
                  onChange={(e) => setNewPw(e.target.value)}
                  placeholder="At least 8 characters"
                  autoComplete="new-password"
                />
                <Button type="submit" variant="outline" loading={pwSaving}>
                  Update Password
                </Button>
              </form>
            </div>
          </div>

          {/* Right — stats snapshot */}
          <div className="space-y-4">
            <div className="bg-white border border-mauve-200 rounded-xl p-5">
              <h3 className="font-semibold text-rose-900 mb-4 text-sm uppercase tracking-wider">
                Reading Snapshot
              </h3>
              {stats ? (
                <div className="space-y-3">
                  {[
                    { icon: '📚', label: 'Books Saved',    val: stats.totalSaved       },
                    { icon: '✅', label: 'Finished',       val: stats.totalFinished    },
                    { icon: '📖', label: 'Reading Now',    val: stats.currentlyReading },
                    { icon: '❤️', label: 'Favourites',    val: stats.favorites        },
                  ].map(({ icon, label, val }) => (
                    <div key={label} className="flex items-center justify-between">
                      <span className="text-sm text-rose-500">{icon} {label}</span>
                      <span className="font-semibold text-rose-700">{val}</span>
                    </div>
                  ))}
                  {stats.favoriteTropeDisplayName && (
                    <div className="pt-3 border-t border-mauve-100">
                      <p className="text-xs text-rose-400 mb-1">Favourite Trope</p>
                      <p className="text-sm font-semibold text-rose-700">
                        {stats.favoriteTropeDisplayName}
                      </p>
                    </div>
                  )}
                </div>
              ) : (
                <p className="text-sm text-rose-400">Add books to your shelf to see stats.</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
