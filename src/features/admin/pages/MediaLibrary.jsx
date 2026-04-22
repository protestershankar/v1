import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
    FiPlus, FiGrid, FiList, FiSearch, FiImage, FiVideo,
    FiFile, FiTrash2, FiInfo, FiDownload, FiX, FiCheckCircle, FiCpu, FiActivity, FiGlobe, FiDatabase, FiLayers, FiTerminal, FiHash, FiZap
} from "react-icons/fi";
import { mockApiService } from "@services/mockApiService";
import { motion, AnimatePresence } from "framer-motion";

export default function MediaLibrary() {
    const queryClient = useQueryClient();
    const [view, setView] = useState("grid");
    const [query, setQuery] = useState("");
    const [selected, setSelected] = useState(null);

    const { data: media = [], isLoading } = useQuery({
        queryKey: ['admin', 'media'],
        queryFn: async () => {
            return [
                { id: 1, name: "Valorant_Banner.jpg", type: "image", size: "1.2 MB", dimensions: "1920x1080", date: "2026-03-01", url: "https://placehold.co/600x400/0f172a/ffffff?text=Valorant+Banner" },
                { id: 2, name: "Tournament_Teaser.mp4", type: "video", size: "45 MB", duration: "0:30", date: "2026-02-28", url: "#" },
                { id: 3, name: "Gzone_Logo_White.svg", type: "image", size: "45 KB", dimensions: "512x512", date: "2025-12-15", url: "https://placehold.co/200x200/6366f1/ffffff?text=GZ+Logo" },
                { id: 4, name: "Sponsor_Package_v2.pdf", type: "file", size: "4.5 MB", pages: 12, date: "2026-03-04", url: "#" },
                { id: 5, name: "BGMI_Map_Guide.png", type: "image", size: "2.8 MB", dimensions: "2560x1440", date: "2026-03-02", url: "https://placehold.co/600x400/1e293b/ffffff?text=BGMI+Map" },
                { id: 6, name: "Apex_Legends_Art.jpg", type: "image", size: "3.1 MB", dimensions: "3840x2160", date: "2026-03-01", url: "https://placehold.co/600x400/020617/ffffff?text=Apex+Art" },
            ];
        }
    });

    const deleteMutation = useMutation({
        mutationFn: async (id) => {
            console.log("Deleting media", id);
            return id;
        },
        onSuccess: () => {
            queryClient.invalidateQueries(['admin', 'media']);
            setSelected(null);
        }
    });

    const filtered = media.filter(m => m.name.toLowerCase().includes(query.toLowerCase()));

    const handleDelete = (id) => {
        if (confirm("Delete this asset permanently from the cloud vault?")) {
            deleteMutation.mutate(id);
        }
    };

    if (isLoading) return (
        <div className="flex flex-col items-center justify-center p-40 gap-8">
            <FiCpu size={50} className="animate-spin text-[var(--theme-primary)]" />
            <div className="text-center animate-pulse text-[var(--theme-primary)] font-black uppercase tracking-[0.6em] text-[11px] italic">SYNCHRONIZING_CLOUDNODE_v4...</div>
        </div>
    );

    return (
        <div className="space-y-16 pb-32 relative min-h-screen">
            {/* Cinematic Background Artifacts */}
            <div className="fixed inset-0 pointer-events-none overflow-hidden">
                <div className="absolute top-[-10%] right-[-10%] w-[80%] h-[80%] bg-[var(--theme-primary)]/5 blur-[180px] rounded-full animate-pulse-slow" />
            </div>

            <header className="flex flex-col md:flex-row md:items-end justify-between gap-12 relative z-10 px-2">
                <div className="space-y-8">
                    <div className="flex items-center gap-6 group">
                        <div className="w-16 h-1 bg-[var(--theme-primary)] rounded-full animate-pulse-slow shadow-[0_0_10px_rgba(var(--theme-primary-rgb),0.5)]" />
                        <span className="text-[12px] font-black uppercase tracking-[0.8em] text-[var(--theme-primary)] italic leading-none opacity-80">v4.08_MEDIA_ARCHIVE</span>
                    </div>
                    <h1 className="text-7xl md:text-8xl font-black uppercase tracking-tighter italic leading-[0.8] text-[var(--theme-text)]">Cloud <br/><span className="text-transparent text-stroke-thin opacity-20">REPOSITORY</span></h1>
                </div>

                <div className="flex flex-wrap items-center gap-8 relative z-10">
                    <div className="flex bg-[var(--theme-card)]/80 backdrop-blur-3xl p-2 rounded-[2.2rem] border-2 border-[var(--theme-border)] shadow-4xl group">
                        <button
                            onClick={() => setView("grid")}
                            className={`px-6 py-3 rounded-2xl transition-all flex items-center gap-4 text-[11px] font-black uppercase tracking-widest italic ${view === "grid" ? "bg-[var(--theme-text)] text-[var(--theme-bg)] shadow-4xl" : "text-[var(--theme-text-muted)] hover:text-[var(--theme-text)] opacity-40 hover:opacity-100"}`}
                        >
                            <FiGrid size={18} /> {view === "grid" && "GRID"}
                        </button>
                        <button
                            onClick={() => setView("list")}
                            className={`px-6 py-3 rounded-2xl transition-all flex items-center gap-4 text-[11px] font-black uppercase tracking-widest italic ${view === "list" ? "bg-[var(--theme-text)] text-[var(--theme-bg)] shadow-4xl" : "text-[var(--theme-text-muted)] hover:text-[var(--theme-text)] opacity-40 hover:opacity-100"}`}
                        >
                            <FiList size={18} /> {view === "list" && "LIST"}
                        </button>
                    </div>
                    <button className="bg-[var(--theme-text)] text-[var(--theme-bg)] px-10 py-6 rounded-full text-[12px] font-black uppercase tracking-[0.5em] italic hover:bg-[var(--theme-primary)] hover:text-white hover:scale-105 active:scale-95 transition-all flex items-center gap-6 shadow-4xl border-4 border-white/5 group font-black">
                        <FiPlus size={20} strokeWidth={3} className="group-hover:rotate-90 transition-transform" /> INITIATE_UPLOAD
                    </button>
                </div>
            </header>

            <div className="flex gap-12 flex-col xl:flex-row relative z-10">
                <main className="flex-1 space-y-10">
                    <div className="bg-[var(--theme-card)]/80 backdrop-blur-3xl rounded-[3rem] border-2 border-[var(--theme-border)] p-5 shadow-4xl flex items-center gap-8 group/search focus-within:border-[var(--theme-primary)]/40 transition-all overflow-hidden relative">
                         <div className="absolute top-0 left-0 w-1 h-full bg-[var(--theme-primary)] translate-y-full group-focus-within/search:translate-y-0 transition-transform duration-500" />
                        <div className="w-14 h-14 rounded-2xl bg-[var(--theme-bg-alt)]/50 flex items-center justify-center text-[var(--theme-primary)] shadow-inner group-focus-within/search:rotate-90 transition-transform duration-500"><FiSearch size={22} strokeWidth={3} /></div>
                        <input
                            placeholder="TRACE_ENTITY_SYNC (FILENAME, EXTENSION, OR METADATA)..."
                            className="bg-transparent text-[13px] font-black italic outline-none flex-1 text-[var(--theme-text)] placeholder:text-[var(--theme-text-muted)] placeholder:opacity-20 tracking-widest uppercase"
                            value={query}
                            onChange={e => setQuery(e.target.value)}
                        />
                        <div className="hidden lg:flex items-center gap-4 px-6 py-3 bg-[var(--theme-bg-alt)]/50 rounded-2xl border-2 border-[var(--theme-border)] text-[9px] font-black text-[var(--theme-text-muted)] opacity-30 italic tracking-[0.2em] uppercase">QUERY_INPUT_ACTIVE</div>
                    </div>

                    <AnimatePresence mode="wait">
                        {view === "grid" ? (
                            <motion.div 
                                key="grid"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                                className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4 2xl:grid-cols-5 gap-8"
                            >
                                {filtered.map((m, idx) => (
                                    <motion.div
                                        key={m.id}
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        transition={{ delay: idx * 0.05 }}
                                        onClick={() => setSelected(m)}
                                        className={`bg-[var(--theme-card)]/80 backdrop-blur-3xl p-5 rounded-[3.5rem] cursor-crosshair transition-all border-4 relative group/item flex flex-col items-center justify-center text-center shadow-4xl
                                            ${selected?.id === m.id ? "border-[var(--theme-primary)] scale-[1.05]" : "border-[var(--theme-border)] hover:border-[var(--theme-primary)]/40 hover:-translate-y-2"}`}
                                    >
                                        <div className="aspect-square w-full bg-[var(--theme-bg-alt)]/50 rounded-[2.5rem] overflow-hidden flex items-center justify-center mb-6 relative border-2 border-[var(--theme-border)] group-hover/item:border-[var(--theme-primary)]/20 transition-all">
                                            {m.type === "image" ? (
                                                <img src={m.url} alt={m.name} className="w-full h-full object-cover group-hover/item:scale-125 transition-transform duration-[2s] opacity-80 group-hover/item:opacity-100" />
                                            ) : m.type === "video" ? (
                                                <div className="w-full h-full flex flex-col items-center justify-center bg-black/40 group-hover/item:bg-black/60 transition-colors">
                                                    <FiVideo size={48} className="text-[var(--theme-primary)] opacity-40 group-hover/item:opacity-100 group-hover/item:scale-110 transition-all animate-pulse" />
                                                    <span className="text-[10px] font-black text-[var(--theme-primary)] mt-4 tracking-[0.4em] uppercase italic opacity-40">VIDEO_STREAM</span>
                                                </div>
                                            ) : (
                                                <div className="w-full h-full flex flex-col items-center justify-center bg-[var(--theme-primary)]/[0.03]">
                                                    <FiFile size={48} className="text-[var(--theme-primary)] opacity-20 group-hover/item:opacity-60 transition-opacity" />
                                                    <span className="text-[10px] font-black text-[var(--theme-primary)] mt-4 tracking-[0.4em] uppercase italic opacity-20">DATA_SHARD</span>
                                                </div>
                                            )}
                                            {selected?.id === m.id && (
                                                <div className="absolute inset-0 bg-[var(--theme-primary)]/10 backdrop-blur-[4px] flex items-center justify-center animate-[fadeIn_0.3s_ease-out]">
                                                    <div className="w-14 h-14 rounded-full bg-[var(--theme-text)] text-[var(--theme-bg)] flex items-center justify-center shadow-4xl border-4 border-white/5"><FiCheckCircle size={24} strokeWidth={3} /></div>
                                                </div>
                                            )}
                                        </div>
                                        <div className="px-2 w-full pb-4 space-y-2">
                                            <div className="text-[12px] font-black text-[var(--theme-text)] truncate uppercase tracking-tighter italic group-hover/item:text-[var(--theme-primary)] transition-colors">{m.name}</div>
                                            <div className="text-[9px] text-[var(--theme-text-muted)] font-black uppercase tracking-[0.3em] opacity-40 italic flex items-center justify-center gap-4">
                                                {m.size} <FiHash className="opacity-40" /> {m.type.toUpperCase()}
                                            </div>
                                        </div>
                                        <div className="absolute top-4 right-4 opacity-0 group-hover/item:opacity-100 transition-opacity">
                                             <FiZap className="text-[var(--theme-primary)] animate-pulse" />
                                        </div>
                                    </motion.div>
                                ))}
                            </motion.div>
                        ) : (
                            <motion.div 
                                key="list"
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                className="bg-[var(--theme-card)]/80 backdrop-blur-3xl rounded-[4rem] border-2 border-[var(--theme-border)] overflow-hidden shadow-4xl relative"
                            >
                                <div className="p-12 border-b-2 border-dashed border-[var(--theme-border)]">
                                    <h3 className="text-[12px] font-black uppercase tracking-[0.5em] text-[var(--theme-text-muted)] italic opacity-40 flex items-center gap-4"><FiList className="text-[var(--theme-primary)]" /> ASSET_INDEX_STREAM</h3>
                                </div>
                                <table className="w-full text-left border-collapse">
                                    <thead>
                                        <tr className="border-b-2 border-dashed border-[var(--theme-border)]/50">
                                            <th className="pl-16 py-10 text-[10px] font-black uppercase tracking-[0.4em] text-[var(--theme-text-muted)] opacity-30 italic">CORE_UNIT</th>
                                            <th className="py-10 text-[10px] font-black uppercase tracking-[0.4em] text-[var(--theme-text-muted)] opacity-30 italic">IDENTIFIER</th>
                                            <th className="py-10 text-[10px] font-black uppercase tracking-[0.4em] text-[var(--theme-text-muted)] opacity-30 italic text-center">CLASS_TYPE</th>
                                            <th className="py-10 text-[10px] font-black uppercase tracking-[0.4em] text-[var(--theme-text-muted)] opacity-30 italic">PAYLOAD_WEIGHT</th>
                                            <th className="py-10 text-[10px] font-black uppercase tracking-[0.4em] text-[var(--theme-text-muted)] opacity-30 italic">SYNC_STAMP</th>
                                            <th className="pr-16 py-10 text-right text-[10px] font-black uppercase tracking-[0.4em] text-[var(--theme-text-muted)] opacity-30 italic">CONTROLS</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y-2 divide-dashed divide-[var(--theme-border)]/30">
                                        {filtered.map(m => (
                                            <tr
                                                key={m.id}
                                                className={`group hover:bg-[var(--theme-bg-alt)]/50 transition-all cursor-crosshair ${selected?.id === m.id ? "bg-[var(--theme-primary)]/[0.03] translate-x-4 shadow-4xl" : ""}`}
                                                onClick={() => setSelected(m)}
                                            >
                                                <td className="pl-16 py-8">
                                                    <div className="w-16 h-16 rounded-[1.2rem] bg-[var(--theme-bg-alt)] border-2 border-[var(--theme-border)] flex items-center justify-center group-hover:bg-[var(--theme-text)] group-hover:text-[var(--theme-bg)] transition-all shadow-inner relative overflow-hidden">
                                                        {m.type === "image" ? <FiImage size={24} /> : m.type === "video" ? <FiVideo size={24} /> : <FiFile size={24} />}
                                                        <div className="absolute inset-0 bg-gradient-to-tr from-[var(--theme-primary)]/10 to-transparent" />
                                                    </div>
                                                </td>
                                                <td className="text-[14px] font-black text-[var(--theme-text)] uppercase tracking-tighter italic leading-none group-hover:text-[var(--theme-primary)] transition-colors">{m.name}</td>
                                                <td className="text-center">
                                                    <span className="text-[10px] font-black uppercase tracking-[0.3em] text-[var(--theme-primary)] italic px-6 py-2 rounded-full bg-[var(--theme-primary)]/5 border-2 border-[var(--theme-primary)]/10">{m.type}</span>
                                                </td>
                                                <td className="text-[12px] text-[var(--theme-text-muted)] font-black italic tracking-widest tabular-nums opacity-60">{m.size}</td>
                                                <td className="text-[11px] text-[var(--theme-text-muted)] font-black italic opacity-30 tabular-nums">{m.date}</td>
                                                <td className="pr-16 text-right">
                                                    <button
                                                        className="w-12 h-12 rounded-2xl bg-[var(--status-error-soft)] text-[var(--status-error)] flex items-center justify-center hover:bg-[var(--status-error)] hover:text-white transition-all shadow-inner border-2 border-[var(--status-error)]/10 relative group/del"
                                                        onClick={(e) => { e.stopPropagation(); handleDelete(m.id); }}
                                                    >
                                                        <FiTrash2 size={18} strokeWidth={2.5} className="group-hover/del:scale-110" />
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </main>

                {/* Details Sidebar (High-Contrast Forensic Workspace) */}
                <aside className="w-full xl:w-[480px] shrink-0 relative z-10">
                    <AnimatePresence mode="wait">
                        {selected ? (
                            <motion.div 
                                key={selected.id}
                                initial={{ opacity: 0, x: 50 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: 50 }}
                                className="bg-[var(--theme-card)]/80 backdrop-blur-3xl rounded-[4.5rem] border-2 border-[var(--theme-border)] p-12 shadow-4xl sticky top-32 ring-4 ring-white/5 overflow-hidden group/detail"
                            >
                                <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-[var(--theme-primary)] opacity-5 rounded-full blur-[100px] -mr-48 -mt-48 group-hover/detail:scale-150 transition-transform duration-[10s] pointer-events-none" />
                                
                                <div className="flex items-center justify-between mb-12 relative z-10">
                                    <div className="space-y-3">
                                        <h3 className="text-[11px] font-black uppercase tracking-[0.5em] flex items-center gap-4 text-[var(--theme-primary)] italic leading-none">
                                            <FiInfo strokeWidth={3} className="animate-pulse" /> ASSET_INTEL_v4
                                        </h3>
                                        <p className="text-[10px] font-black uppercase tracking-[0.3em] text-[var(--theme-text-muted)] opacity-20 italic">ENTITY_DIAGNOSTIC_PROTOCOL</p>
                                    </div>
                                    <button onClick={() => setSelected(null)} className="w-14 h-14 rounded-2xl bg-[var(--theme-bg-alt)] border-2 border-[var(--theme-border)] flex items-center justify-center text-[var(--theme-text-muted)] hover:text-[var(--status-error)] transition-all shadow-inner group/close"><FiX size={24} strokeWidth={3} className="group-hover/close:rotate-90 transition-transform" /></button>
                                </div>

                                <div className="aspect-[16/10] bg-black rounded-[3rem] overflow-hidden mb-12 shadow-4xl relative group/preview border-4 border-white/5">
                                    {selected.type === "image" ? (
                                        <img src={selected.url} alt={selected.name} className="w-full h-full object-contain p-4 group-hover/preview:scale-110 transition-transform duration-[5s]" />
                                    ) : (
                                        <div className="w-full h-full flex flex-col items-center justify-center bg-[var(--theme-bg-alt)]/20 text-white/5 whitespace-nowrap overflow-hidden italic font-black">
                                            <FiDatabase size={300} className="scale-[2.5] opacity-5 -rotate-12" />
                                            <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/40 backdrop-blur-md gap-8">
                                                {selected.type === "video" ? <FiVideo size={80} className="text-[var(--theme-primary)] animate-pulse" /> : <FiFile size={80} className="text-[var(--theme-primary)] opacity-40" />}
                                                <span className="text-[11px] font-black tracking-[1em] uppercase text-white/30 ml-4">PREVIEW_LOCK_v4</span>
                                            </div>
                                        </div>
                                    )}
                                    <div className="absolute bottom-6 left-8 px-6 py-2 bg-black/80 backdrop-blur-md rounded-full border-2 border-white/10 text-[9px] font-black text-[var(--theme-primary)] italic tracking-widest flex items-center gap-4">
                                        <FiActivity size={12} strokeWidth={3} className="animate-pulse" /> LIVE_BUFFER_SECURE
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 gap-6 relative z-10">
                                    <div className="p-8 bg-[var(--theme-bg-alt)]/40 rounded-[2.5rem] border-2 border-[var(--theme-border)] shadow-inner group/field hover:border-[var(--theme-primary)]/20 transition-all">
                                        <label className="text-[10px] font-black text-[var(--theme-primary)] uppercase tracking-[0.4em] block mb-3 italic opacity-40">FILENAME_SIGNATURE</label>
                                        <div className="text-[15px] font-black text-[var(--theme-text)] break-all leading-tight italic uppercase tracking-tighter tabular-nums selection:bg-[var(--theme-primary)]/30">{selected.name}</div>
                                    </div>

                                    <div className="grid grid-cols-2 gap-6">
                                        <div className="p-8 bg-[var(--theme-bg-alt)]/40 rounded-[2.5rem] border-2 border-[var(--theme-border)] shadow-inner flex flex-col justify-between">
                                            <label className="text-[10px] font-black text-[var(--theme-primary)] uppercase tracking-[0.4em] block mb-3 italic opacity-40">CLASS</label>
                                            <div className="text-xl font-black uppercase text-[var(--theme-text)] tracking-widest italic leading-none">{selected.type}</div>
                                        </div>
                                        <div className="p-8 bg-[var(--theme-bg-alt)]/40 rounded-[2.5rem] border-2 border-[var(--theme-border)] shadow-inner flex flex-col justify-between">
                                            <label className="text-[10px] font-black text-[var(--theme-primary)] uppercase tracking-[0.4em] block mb-3 italic opacity-40">WEIGHT</label>
                                            <div className="text-xl font-black text-[var(--theme-text)] italic tracking-tighter tabular-nums leading-none">{selected.size}</div>
                                        </div>
                                    </div>

                                    {selected.dimensions && (
                                        <div className="p-8 bg-[var(--theme-bg-alt)]/40 rounded-[2.5rem] border-2 border-[var(--theme-border)] shadow-inner">
                                            <label className="text-[10px] font-black text-[var(--theme-primary)] uppercase tracking-[0.4em] block mb-3 italic opacity-40">PIXEL_RESOLUTION</label>
                                            <div className="text-xl font-black text-[var(--theme-text)] opacity-60 tracking-widest tabular-nums italic leading-none flex items-center gap-6">
                                                {selected.dimensions} <span className="text-[10px] opacity-20 tracking-[0.1em]">PX_VECTORS</span>
                                            </div>
                                        </div>
                                    )}

                                    <div className="p-8 bg-[var(--theme-text)] rounded-[2.5rem] shadow-4xl relative overflow-hidden group/url">
                                        <div className="absolute inset-0 bg-gradient-to-tr from-[var(--theme-primary)]/10 to-transparent pointer-events-none" />
                                        <label className="text-[10px] font-black text-[var(--theme-bg)] uppercase tracking-[0.6em] block mb-4 italic leading-none">PUBLIC_DOMAIN_VECTOR_URL</label>
                                        <div className="text-[10px] font-black text-[var(--theme-bg)] break-all leading-relaxed bg-[var(--theme-bg)]/10 p-4 rounded-2xl italic tracking-widest selection:bg-[var(--theme-primary)] selection:text-white">
                                            HTTPS://GZONESPHERE.CLOUD/v1/CDN/MEDIA/SECURE/0X_{selected.name.toUpperCase()}
                                        </div>
                                    </div>
                                </div>

                                <div className="mt-12 flex gap-4 relative z-10">
                                    <button className="flex-1 bg-[var(--theme-text)] text-[var(--theme-bg)] rounded-[2rem] py-8 text-[12px] font-black uppercase tracking-[0.5em] flex items-center justify-center gap-6 shadow-4xl hover:bg-[var(--theme-primary)] hover:text-white hover:scale-[1.05] active:scale-95 transition-all group font-black italic border-4 border-white/5">
                                        <FiDownload className="group-hover:translate-y-2 transition-transform" strokeWidth={3} /> EXEC_DOWNLOAD
                                    </button>
                                    <button className="w-24 bg-[var(--status-error-soft)] text-[var(--status-error)] rounded-[2rem] flex items-center justify-center hover:bg-[var(--status-error)] hover:text-white transition-all shadow-inner border-2 border-[var(--status-error)]/10" onClick={() => handleDelete(selected.id)}>
                                        <FiTrash2 size={28} strokeWidth={2.5} />
                                    </button>
                                </div>
                                <FiTerminal size={400} className="absolute bottom-[-100px] left-[-100px] text-[var(--theme-text)] opacity-[0.01] pointer-events-none -rotate-12 group-hover/detail:rotate-12 transition-transform duration-[20s]" />
                            </motion.div>
                        ) : (
                            <motion.div 
                                key="none"
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="bg-[var(--theme-card)]/40 backdrop-blur-3xl rounded-[5rem] border-4 border-dashed border-[var(--theme-border)] p-32 text-center sticky top-32 flex flex-col items-center justify-center group hover:border-[var(--theme-primary)]/40 transition-all shadow-inner"
                            >
                                <div className="w-32 h-32 rounded-[3.5rem] bg-[var(--theme-bg-alt)]/50 flex items-center justify-center mb-10 group-hover:scale-125 group-hover:rotate-12 transition-all shadow-4xl relative overflow-hidden">
                                     <FiImage size={50} className="text-[var(--theme-primary)] opacity-20 relative z-10 animate-pulse" />
                                     <div className="absolute inset-0 bg-gradient-to-tr from-[var(--theme-primary)]/10 to-transparent" />
                                </div>
                                <div className="space-y-4">
                                    <p className="text-[13px] font-black uppercase tracking-[0.6em] text-[var(--theme-text-muted)] italic leading-relaxed opacity-40 px-12">SELECT_OBJECTIVE_UNIT_TO_LOAD_INTELLIGENCE_SHARD</p>
                                    <div className="flex justify-center gap-6 text-[var(--theme-primary)] opacity-10">
                                         <FiGlobe size={24} />
                                         <FiActivity size={24} />
                                         <FiLayers size={24} />
                                    </div>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </aside>
            </div>
        </div>
    );
}
