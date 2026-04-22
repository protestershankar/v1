import React, { useState } from 'react';
import { FiUsers, FiUserPlus, FiUserCheck, FiEye, FiSettings, FiSearch } from 'react-icons/fi';
import FriendsList from './FriendsList';
import FollowersList from './FollowersList';
import FriendRequestCard from './FriendRequestCard';

const SocialGraphPanel = ({ isOwner, masterProfile }) => {
  const [activeTab, setActiveTab] = useState('friends');
  const [searchQuery, setSearchQuery] = useState('');

  const tabs = [
    { id: 'friends', label: 'Friends', icon: FiUsers },
    { id: 'followers', label: 'Followers', icon: FiUserCheck },
    { id: 'following', label: 'Following', icon: FiUserPlus },
  ];

  if (isOwner) {
    tabs.push({ id: 'requests', label: 'Requests', icon: FiUserPlus });
  }

  const handleVisibilityChange = (value) => {
    // Call update mutation
    console.log('Update visibility:', value);
  };

  return (
    <div className="bg-[var(--theme-card)]/50 backdrop-blur-2xl rounded-[3rem] border-2 border-[var(--theme-border)] overflow-hidden flex flex-col h-[600px] shadow-sm">
      {/* Header & Tabs */}
      <div className="p-8 border-b-2 border-[var(--theme-border)] bg-[var(--theme-bg-alt)]/30">
        <div className="flex items-center justify-between mb-8">
           <div className="flex items-center gap-4">
              <div className="w-1.5 h-6 bg-[var(--theme-secondary)] rounded-full" />
              <h2 className="text-xl font-black uppercase tracking-tighter text-[var(--theme-text)] italic leading-none">Social_Graph.node</h2>
           </div>
           
           {isOwner && (
             <div className="flex items-center gap-2">
                <FiEye size={12} className="text-[var(--theme-text-muted)]" />
                <select 
                  className="bg-transparent text-[10px] font-black uppercase tracking-widest text-[var(--theme-text-muted)] outline-none cursor-pointer hover:text-[var(--theme-primary)]"
                  defaultValue={masterProfile?.social_visibility || 'everyone'}
                  onChange={(e) => handleVisibilityChange(e.target.value)}
                >
                  <option value="everyone">Public</option>
                  <option value="connections">Network</option>
                  <option value="private">Private</option>
                </select>
             </div>
           )}
        </div>

        <div className="flex gap-2 p-1 bg-[var(--theme-bg)] rounded-2xl border-2 border-[var(--theme-border)]">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                activeTab === tab.id 
                  ? 'bg-[var(--theme-card)] text-[var(--theme-primary)] shadow-sm border-2 border-[var(--theme-border)]' 
                  : 'text-[var(--theme-text-muted)] hover:text-[var(--theme-text)]'
              }`}
            >
              <tab.icon size={14} />
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Search Overlay for List */}
      <div className="px-8 py-4 bg-[var(--theme-bg-alt)]/10 border-b-2 border-[var(--theme-border)] flex items-center gap-3">
         <FiSearch className="text-[var(--theme-text-muted)]" size={14} />
         <input 
            type="text" 
            placeholder={`SEARCH_${activeTab.toUpperCase()}...`}
            className="bg-transparent w-full text-[10px] font-black uppercase tracking-[0.2em] outline-none text-[var(--theme-text)] placeholder:opacity-30"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
         />
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto custom-scrollbar p-6">
        {activeTab === 'friends' && <FriendsList hideHeader searchQuery={searchQuery} />}
        {activeTab === 'followers' && <FollowersList hideHeader searchQuery={searchQuery} />}
        {activeTab === 'following' && <div>Following List (Coming Soon)</div>}
        {activeTab === 'requests' && isOwner && (
          <div className="flex flex-col gap-4">
             {/* Map over requests */}
             <FriendRequestCard />
             <FriendRequestCard />
          </div>
        )}
      </div>

      {/* Footer Stat */}
      <div className="p-6 bg-[var(--theme-bg-alt)]/30 border-t-2 border-[var(--theme-border)] flex items-center justify-between text-[9px] font-black uppercase tracking-[0.3em] text-[var(--theme-text-muted)] italic opacity-60">
         <span>NETWORK_LATENCY: 12ms</span>
         <span>SYNC_STABLE</span>
      </div>
    </div>
  );
};

export default SocialGraphPanel;
