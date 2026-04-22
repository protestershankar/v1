export default function ProfileCardStack() {
  return (
    <div className="relative w-full max-w-[380px] h-[480px] mx-auto">
      {/* Background card — Art sub-profile */}
      <div
        className="absolute inset-0 rounded-2xl bg-[#FAF5FF] border border-[#DDD6FE] p-6"
        style={{ transform: 'rotate(-3deg) translateY(24px)', opacity: 0.85, zIndex: 1 }}
      >
        <span className="inline-block bg-[#7C3AED] text-white text-xs font-semibold px-3 py-1 rounded-full mb-4">Art · Visual</span>
        <p className="font-bold text-[#4C1D95]">artguru_maya</p>
        <p className="text-sm text-[#6D28D9] mt-1">Concept Art · Character Design</p>
      </div>
      {/* Middle card — Esports sub-profile */}
      <div
        className="absolute inset-0 rounded-2xl bg-[#F0FDF4] border border-[#BBF7D0] p-6"
        style={{ transform: 'rotate(2deg) translateY(12px)', opacity: 0.92, zIndex: 2 }}
      >
        <span className="inline-block bg-[#16A34A] text-white text-xs font-semibold px-3 py-1 rounded-full mb-4">Esports · Play</span>
        <p className="font-bold text-[#14532D]">viper_001</p>
        <p className="text-sm text-[#166534] mt-1">Valorant · Radiant</p>
      </div>
      {/* Front card — Master Profile */}
      <div
        className="absolute inset-0 rounded-2xl bg-white border border-[#E2E8F0] p-6"
        style={{ transform: 'rotate(0deg)', zIndex: 3, boxShadow: '0 20px 40px rgba(0,0,0,0.10)' }}
      >
        <div className="text-xs font-semibold text-[#94A3B8] uppercase tracking-wider mb-4">Master Profile</div>
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-xl bg-[#DBEAFE] flex items-center justify-center text-[#1D4ED8] font-black text-lg">K</div>
          <div>
            <p className="font-bold text-[#0F172A]">kunal_gzs</p>
            <p className="text-xs text-[#64748B]">Trust Score: 8.4</p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2">
          {['3 sub-profiles', '12 verified skills', 'Level: Hustler', 'Esports + Dev + Art'].map(s => (
            <span key={s} className="text-xs bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg px-2 py-1.5 text-[#374151] font-medium">{s}</span>
          ))}
        </div>
      </div>
    </div>
  );
}
