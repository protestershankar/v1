import React from 'react';
import { FiUser, FiMail, FiGlobe, FiInfo, FiCamera } from 'react-icons/fi';
import { useProfile } from '@/services/mutators/useProfile';
import GlobalAvailabilityPanel from './GlobalAvailabilityPanel';

const ProfileSettingsForm = ({ profile, user }) => {
  const { useUpdateProfile } = useProfile();
  const updateProfile = useUpdateProfile();

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData.entries());
    updateProfile.mutate(data);
  };

  return (
    <div className="space-y-12">
      <form onSubmit={handleSubmit} className="bg-[var(--theme-card)]/50 backdrop-blur-2xl rounded-[3rem] border-2 border-[var(--theme-border)] p-10 shadow-sm space-y-8">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-1.5 h-6 bg-[var(--theme-primary)] rounded-full" />
          <h2 className="text-xl font-black uppercase tracking-tighter text-[var(--theme-text)] italic leading-none">Identity_Core.cfg</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-[0.3em] text-[var(--theme-text-muted)] italic px-4">Master_Handle</label>
            <div className="relative">
              <FiUser className="absolute left-6 top-1/2 -translate-y-1/2 text-[var(--theme-primary)]" />
              <input 
                name="username"
                defaultValue={user?.username}
                className="w-full bg-[var(--theme-bg-alt)] border-2 border-[var(--theme-border)] rounded-2xl py-4 pl-14 pr-6 text-sm font-bold text-[var(--theme-text)] focus:border-[var(--theme-primary)] transition-all outline-none"
                placeholder="USERNAME"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-[0.3em] text-[var(--theme-text-muted)] italic px-4">Real_Name_Record</label>
            <div className="relative">
              <FiInfo className="absolute left-6 top-1/2 -translate-y-1/2 text-[var(--theme-primary)]" />
              <input 
                name="real_name"
                defaultValue={profile?.real_name}
                className="w-full bg-[var(--theme-bg-alt)] border-2 border-[var(--theme-border)] rounded-2xl py-4 pl-14 pr-6 text-sm font-bold text-[var(--theme-text)] focus:border-[var(--theme-primary)] transition-all outline-none"
                placeholder="REAL NAME"
              />
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-[10px] font-black uppercase tracking-[0.3em] text-[var(--theme-text-muted)] italic px-4">Primary_Uplink (Email)</label>
          <div className="relative">
            <FiMail className="absolute left-6 top-1/2 -translate-y-1/2 text-[var(--theme-primary)]" />
            <input 
              name="email"
              defaultValue={user?.email}
              disabled
              className="w-full bg-[var(--theme-bg-alt)]/50 border-2 border-[var(--theme-border)] rounded-2xl py-4 pl-14 pr-6 text-sm font-bold text-[var(--theme-text-muted)] cursor-not-allowed italic"
              placeholder="EMAIL_ADDRESS"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-[10px] font-black uppercase tracking-[0.3em] text-[var(--theme-text-muted)] italic px-4">Entity_Bio</label>
          <textarea 
            name="bio"
            defaultValue={profile?.bio}
            rows={4}
            className="w-full bg-[var(--theme-bg-alt)] border-2 border-[var(--theme-border)] rounded-3xl py-4 px-6 text-sm font-bold text-[var(--theme-text)] focus:border-[var(--theme-primary)] transition-all outline-none resize-none"
            placeholder="DESCRIBE_YOUR_ESSENCE..."
          />
        </div>

        <div className="flex justify-end pt-4">
          <button 
            type="submit"
            disabled={updateProfile.isPending}
            className="gzs-btn-primary !px-12 !py-4"
          >
            {updateProfile.isPending ? 'SYNCING...' : 'COMMIT_CHANGES'}
          </button>
        </div>
      </form>

      <GlobalAvailabilityPanel masterProfile={profile} />
    </div>
  );
};

export default ProfileSettingsForm;
