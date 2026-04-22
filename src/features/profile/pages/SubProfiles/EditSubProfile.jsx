import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
    FiArrowLeft, FiSave, FiPlus, FiX, FiUser, FiEdit3, FiAward,
    FiLink, FiTrash2, FiCheck, FiLoader, FiExternalLink, FiCpu, FiTarget, FiZap, FiTerminal, FiShield, FiHash
} from 'react-icons/fi';
import { useAuth } from '@/app/providers/AuthProvider';
import { mockApiService } from '@/services/mockApiService';
import { useToast } from '@/shared/components/Toast';
import { useTheme } from '@/app/providers/ThemeProvider';
import Navbar from '@/shared/components/Navbar';
import Footer from '@/shared/components/Footer';
import { Helmet } from 'react-helmet-async';

const SUB_PROFILE_META = {
    dev:      { label: 'DEVELOPER', color: 'bg-[var(--theme-primary)]', accent: 'text-[var(--theme-primary-light)]', border: 'border-[var(--theme-primary)]/30', bg: 'bg-[var(--theme-primary-soft)]', suggestedSkills: ['Unity', 'Unreal Engine', 'C#', 'C++', 'Python', 'Level Design', 'Game Design', 'Mobile Dev', 'Multiplayer Networking', 'Shader Programming'] },
    esports:  { label: 'ESPORTS PRO', color: 'bg-[var(--theme-primary)]', accent: 'text-[var(--theme-primary-light)]', border: 'border-[var(--theme-primary)]/30', bg: 'bg-[var(--theme-primary-soft)]', suggestedSkills: ['VALORANT', 'CS2', 'BGMI', 'IGL', 'Analyst', 'Coaching', 'Team Strategy', 'VOD Review', 'Tournament Play', 'Mechanical Skill'] },
    content:  { label: 'CONTENT CREATOR', color: 'bg-[var(--theme-primary)]', accent: 'text-[var(--theme-primary-light)]', border: 'border-[var(--theme-primary)]/30', bg: 'bg-[var(--theme-primary-soft)]', suggestedSkills: ['Streaming', 'YouTube', 'Video Editing', 'Community Management', 'Journalism', 'Social Media', 'Podcast', 'Photography', 'Branding', 'SEO'] },
    business: { label: 'ESPORTS MGMT', color: 'bg-[var(--theme-primary)]', accent: 'text-[var(--theme-primary-light)]', border: 'border-[var(--theme-primary)]/30', bg: 'bg-[var(--theme-primary-soft)]', suggestedSkills: ['Publishing', 'Monetization', 'Product Management', 'Marketing', 'PR', 'Partnerships', 'Fundraising', 'Esports Management', 'Operations', 'Analytics'] },
    art:      { label: 'GAME ARTIST', color: 'bg-[var(--theme-primary)]', accent: 'text-[var(--theme-primary-light)]', border: 'border-[var(--theme-primary)]/30', bg: 'bg-[var(--theme-primary-soft)]', suggestedSkills: ['Character Design', 'Concept Art', 'Environment Art', 'Blender', 'Procreate', 'Photoshop', 'Illustrator', 'UI/UX', '3D Modeling', 'VFX'] },
    writing:  { label: 'WRITER & LORE', color: 'bg-[var(--theme-primary)]', accent: 'text-[var(--theme-primary-light)]', border: 'border-[var(--theme-primary)]/30', bg: 'bg-[var(--theme-primary-soft)]', suggestedSkills: ['Narrative Design', 'World-Building', 'Script Writing', 'Dialogue', 'Blog Writing', 'Lore Design', 'Technical Writing', 'Editing', 'Copywriting', 'Fiction'] },
    audio:    { label: 'AUDIO & SFX', color: 'bg-[var(--theme-primary)]', accent: 'text-[var(--theme-primary-light)]', border: 'border-[var(--theme-primary)]/30', bg: 'bg-[var(--theme-primary-soft)]', suggestedSkills: ['Composition', 'Sound Design', 'Adaptive Audio', 'FMOD', 'Wwise', 'DAW', 'Orchestration', 'SFX', 'Voice Direction', 'Mixing & Mastering'] },
};

const EXPERIENCE_LEVELS = [
    { value: 'beginner', label: 'BEGINNER', desc: 'JUST STARTING OUT' },
    { value: 'intermediate', label: 'INTERMEDIATE', desc: 'SOME EXPERIENCE' },
    { value: 'advanced', label: 'ADVANCED', desc: 'HIGHLY EXPERIENCED' },
    { value: 'expert', label: 'EXPERT', desc: 'PROFESSIONAL LEVEL' },
];

const EditSubProfile = () => {
    const { type } = useParams();
    const { user } = useAuth();
    const navigate = useNavigate();
    const { showToast } = useToast();
    const { setThemeVariant } = useTheme();

    const meta = SUB_PROFILE_META[type] || SUB_PROFILE_META.dev;

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [activeSection, setActiveSection] = useState('basics');

    // Form state
    const [formData, setFormData] = useState({
        username: '',
        display_name: '',
        role_title: '',
        about: '',
        experience_level: 'beginner',
    });
    const [skills, setSkills] = useState([]);
    const [projects, setProjects] = useState([]);

    // Skill input
    const [skillInput, setSkillInput] = useState('');

    const [projectModal, setProjectModal] = useState({ open: false, mode: 'add', data: null, idx: null });
    const [projectForm, setProjectForm] = useState({ title: '', description: '', url: '', tags: '' });

    useEffect(() => {
        setThemeVariant('profile');
    }, [setThemeVariant]);

    useEffect(() => {
        const load = async () => {
            try {
                const sub = await mockApiService.getSubProfile(user?.id, type);
                if (sub) {
                    setFormData({
                        username: sub.username || '',
                        display_name: sub.display_name || '',
                        role_title: sub.role_title || '',
                        about: sub.about || '',
                        experience_level: sub.experience_level || 'beginner',
                    });
                    setSkills(sub.skills || []);
                    setProjects(sub.projects || []);
                }
            } catch {
                // Sub-profile not yet created, show empty form
            } finally {
                setLoading(false);
            }
        };
        if (user?.id) load();
        else setLoading(false);
    }, [user?.id, type]);

    const handleSaveBasics = async () => {
        if (!formData.username.trim() || !formData.role_title.trim()) {
            showToast('CRITICAL: Username and Role Title are required.', 'error');
            return;
        }
        setSaving(true);
        try {
            await mockApiService.updateSubProfile(user?.id, type, {
                ...formData,
                skills,
                projects,
            });
            showToast('Profile updated successfully!', 'success');
            navigate(`/profile/${type}`);
        } catch {
            showToast('Failed to save profile changes.', 'error');
        } finally {
            setSaving(false);
        }
    };

    // ── Skills ──
    const addSkill = () => {
        const trimmed = skillInput.trim();
        if (!trimmed) return;
        if (skills.find(s => s.name.toLowerCase() === trimmed.toLowerCase())) {
            showToast('Skill already exists.', 'error');
            return;
        }
        const newSkill = { id: `s_${Date.now()}`, name: trimmed.toUpperCase(), category: 'General' };
        setSkills(prev => [...prev, newSkill]);
        setSkillInput('');
    };

    const addSuggestedSkill = (name) => {
        if (skills.find(s => s.name.toLowerCase() === name.toLowerCase())) return;
        setSkills(prev => [...prev, { id: `s_${Date.now()}`, name: name.toUpperCase(), category: 'General' }]);
    };

    const removeSkill = (id) => setSkills(prev => prev.filter(s => s.id !== id));

    // ── Projects ──
    const openAddProject = () => {
        setProjectForm({ title: '', description: '', url: '', tags: '' });
        setProjectModal({ open: true, mode: 'add', data: null, idx: null });
    };

    const openEditProject = (project, idx) => {
        setProjectForm({
            title: project.title,
            description: project.description || '',
            url: project.url || '',
            tags: (project.tags || []).join(', '),
        });
        setProjectModal({ open: true, mode: 'edit', data: project, idx });
    };

    const saveProject = () => {
        if (!projectForm.title.trim()) {
            showToast('CRITICAL: Project title required.', 'error');
            return;
        }
        const tags = projectForm.tags.split(',').map(t => t.trim().toUpperCase()).filter(Boolean);
        const newProject = {
            id: projectModal.mode === 'edit' ? projectModal.data.id : `pr_${Date.now()}`,
            title: projectForm.title.trim().toUpperCase(),
            description: projectForm.description.trim(),
            url: projectForm.url.trim(),
            image_url: null,
            tags,
        };

        if (projectModal.mode === 'add') {
            setProjects(prev => [...prev, newProject]);
        } else {
            setProjects(prev => prev.map((p, i) => i === projectModal.idx ? newProject : p));
        }
        setProjectModal({ open: false, mode: 'add', data: null, idx: null });
    };

    const removeProject = (idx) => setProjects(prev => prev.filter((_, i) => i !== idx));

    const SECTIONS = [
        { id: 'basics', label: 'BASIC INFO', icon: <FiCpu /> },
        { id: 'skills', label: 'SKILLS', icon: <FiTarget /> },
        { id: 'projects', label: 'PORTFOLIO', icon: <FiTerminal /> },
    ];

    if (loading) {
        return (
            <div className="min-h-screen bg-[var(--theme-bg)] flex items-center justify-center">
                <div className="relative">
                    <FiLoader className="animate-spin text-[var(--theme-primary)]" size={48} strokeWidth={3} />
                    <div className="absolute inset-0 bg-[var(--theme-primary)]/10 blur-xl animate-pulse" />
                </div>
            </div>
        );
    }

    return (
        <div className={`min-h-screen bg-[var(--theme-bg)] text-[var(--theme-text)] font-body selection:bg-[var(--theme-primary)]/30 theme-${type} pb-32`}>
            <Helmet>
                <title>Edit {meta.label} | GzoneSphere</title>
            </Helmet>

            <Navbar />

            {/* Background Artifacts */}
            <div className="fixed inset-0 pointer-events-none overflow-hidden">
                <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-[var(--theme-primary)]/5 blur-[150px] rounded-full" />
                <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] bg-[var(--theme-primary)]/5 blur-[150px] rounded-full" />
            </div>

            <main className="relative z-10 max-w-5xl mx-auto px-8 pt-32 space-y-16">

                {/* Header Section */}
                <header className="flex flex-col md:flex-row md:items-center justify-between gap-10">
                    <div className="flex items-center gap-8">
                        <button
                            onClick={() => navigate(`/profile/${type}`)}
                            className="w-14 h-14 bg-[var(--theme-card)] border-2 border-[var(--theme-border)] rounded-md flex items-center justify-center hover:text-[var(--theme-primary)] hover:border-[var(--theme-primary)]/40 transition-all shadow-xl group"
                        >
                            <FiArrowLeft size={24} className="group-hover:-translate-x-1 transition-transform" />
                        </button>
                        <div>
                            <div className={`flex items-center gap-3 mb-2`}>
                                <div className="w-2 h-2 bg-[var(--theme-primary)] rounded-full animate-pulse" />
                                <span className={`text-xs font-bold uppercase tracking-widest ${meta.accent}`}>{meta.label}</span>
                            </div>
                            <h1 className="text-3xl md:text-5xl font-black uppercase tracking-tight text-[var(--theme-text)]">
                                Edit Profile
                            </h1>
                        </div>
                    </div>
                    <button
                        onClick={handleSaveBasics}
                        disabled={saving}
                        className="flex items-center gap-3 px-8 py-4 bg-[var(--theme-text)] text-[var(--theme-bg)] rounded-md text-sm font-bold uppercase tracking-widest hover:bg-[var(--theme-primary)] hover:text-white hover:scale-[1.03] active:scale-95 transition-all shadow-[0_0_20px_rgba(var(--theme-primary-rgb),0.4)] group disabled:opacity-50"
                    >
                        {saving ? <FiLoader className="animate-spin" size={20} /> : <FiSave size={20} />}
                        {saving ? 'SAVING...' : 'SAVE PROFILE'}
                    </button>
                </header>

                {/* Tactical Navigation */}
                <div className="flex items-center gap-2 px-3 py-2 bg-[var(--theme-bg-alt)] border border-[var(--theme-border)] rounded-2xl w-fit shadow-sm">
                    {SECTIONS.map(s => (
                        <button
                            key={s.id}
                            onClick={() => setActiveSection(s.id)}
                            className={`flex items-center gap-3 px-6 py-3 rounded-md text-sm font-bold uppercase tracking-widest transition-all ${activeSection === s.id ? 'bg-[var(--theme-text)] text-[var(--theme-bg)] shadow-[0_0_20px_rgba(var(--theme-primary-rgb),0.3)]' : 'text-[var(--theme-text-muted)] hover:text-[var(--theme-text)]'}`}
                        >
                            <span className="opacity-40">{s.icon}</span>
                            {s.label}
                        </button>
                    ))}
                </div>

                <AnimatePresence mode="wait">

                    {/* ── BASICS ── */}
                    {activeSection === 'basics' && (
                        <motion.div
                            key="basics"
                            initial={{ opacity: 0, x: 50 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -50 }}
                            className="bg-[var(--theme-card)] rounded-xl border-2 border-[var(--theme-border)] p-12 md:p-16 shadow-[0_0_20px_rgba(0,0,0,0.5)] space-y-16 relative overflow-hidden"
                        >
                            <div className="flex items-center justify-between mb-8 border-b border-dashed border-[var(--theme-border)] pb-6">
                                <h2 className="text-sm font-bold uppercase tracking-widest text-[var(--theme-primary)]">BASIC INFO</h2>
                                <FiCpu className="text-[var(--theme-primary)] opacity-40" size={24} />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                {/* Username */}
                                <InputField 
                                    label="PROFILE HANDLE" 
                                    placeholder="your_unique_id"
                                    value={formData.username}
                                    onChange={e => setFormData(f => ({ ...f, username: e.target.value.toLowerCase().replace(/\s+/g, '_') }))}
                                    icon={<span className="text-xl font-black">@</span>}
                                    required
                                />

                                {/* Display Name */}
                                <InputField 
                                    label="DISPLAY NAME" 
                                    placeholder="Your Name"
                                    value={formData.display_name}
                                    onChange={e => setFormData(f => ({ ...f, display_name: e.target.value }))}
                                    icon={<FiUser />}
                                />
                            </div>

                            {/* Role Title */}
                            <InputField 
                                label="ROLE / TITLE" 
                                placeholder="e.g. Lead Programmer, Pro Player"
                                value={formData.role_title}
                                onChange={e => setFormData(f => ({ ...f, role_title: e.target.value }))}
                                icon={<FiTerminal />}
                                required
                            />

                            {/* About */}
                            <div className="space-y-3">
                                <label className="text-xs font-bold uppercase tracking-widest text-[var(--theme-text-muted)] ml-4 opacity-70">ABOUT YOU</label>
                                <div className="relative">
                                    <textarea
                                        rows={5}
                                        value={formData.about}
                                        onChange={e => setFormData(f => ({ ...f, about: e.target.value }))}
                                        placeholder="Tell us a little bit about your experience..."
                                        className="w-full px-6 py-5 bg-[var(--theme-bg-alt)] border-2 border-[var(--theme-border)] rounded-2xl text-[14px] font-medium text-[var(--theme-text)] placeholder-[var(--theme-text-muted)]/50 outline-none focus:border-[var(--theme-primary)]/60 transition-all resize-none leading-relaxed tracking-wide shadow-inner"
                                    />
                                    <div className="absolute bottom-4 right-6 text-[10px] font-bold uppercase tracking-widest text-[var(--theme-text-muted)] opacity-50">{formData.about.length} / 500</div>
                                </div>
                            </div>

                            {/* Experience Level */}
                            <div className="space-y-8">
                                <div className="flex items-center gap-4 ml-4">
                                    <FiAward className="text-[var(--theme-primary)]" />
                                    <label className="text-[11px] font-black uppercase tracking-[0.4em] text-[var(--theme-text-muted)] italic opacity-40">SYNC_LEVEL</label>
                                </div>
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                                    {EXPERIENCE_LEVELS.map(level => (
                                        <button
                                            key={level.value}
                                            onClick={() => setFormData(f => ({ ...f, experience_level: level.value }))}
                                            className={`p-8 rounded-lg border-2 text-left transition-all relative overflow-hidden group ${formData.experience_level === level.value ? 'bg-[var(--theme-text)] border-[var(--theme-text)] shadow-[0_0_15px_rgba(255,255,255,0.15)] scale-105' : 'bg-[var(--theme-bg-alt)] border-[var(--theme-border)] hover:border-[var(--theme-primary)]/30 hover:bg-[var(--theme-card)]'}`}
                                        >
                                            <span className={`block text-[12px] font-black uppercase tracking-tighter mb-2 italic ${formData.experience_level === level.value ? 'text-[var(--theme-bg)]' : 'text-[var(--theme-text)]'}`}>
                                                {level.label}
                                            </span>
                                            <span className={`block text-[9px] font-bold uppercase tracking-widest leading-tight ${formData.experience_level === level.value ? 'text-[var(--theme-bg)] opacity-60' : 'text-[var(--theme-text-muted)] opacity-40'}`}>{level.desc}</span>
                                            {formData.experience_level === level.value && <FiCheck size={16} strokeWidth={4} className="absolute top-6 right-6 text-[var(--theme-bg)]" />}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    )}

                    {/* ── SKILLS ── */}
                    {activeSection === 'skills' && (
                        <motion.div
                            key="skills"
                            initial={{ opacity: 0, x: 50 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -50 }}
                            className="space-y-12"
                        >
                            {/* Add Skill Panel */}
                            <div className="bg-[var(--theme-card)] rounded-xl border-2 border-[var(--theme-border)] p-8 md:p-12 shadow-[0_0_20px_rgba(0,0,0,0.5)] space-y-8">
                                <div className="flex items-center justify-between mb-6 border-b border-dashed border-[var(--theme-border)] pb-6">
                                    <h2 className="text-sm font-bold uppercase tracking-widest text-[var(--theme-primary)]">SKILLS</h2>
                                    <FiTarget className="text-[var(--theme-primary)] opacity-40" size={24} />
                                </div>

                                <div className="flex flex-col md:flex-row gap-4">
                                    <div className="flex-1 relative">
                                        <FiTerminal className="absolute left-6 top-1/2 -translate-y-1/2 text-[var(--theme-text-muted)] opacity-40" size={20} />
                                        <input
                                            type="text"
                                            value={skillInput}
                                            onChange={e => setSkillInput(e.target.value)}
                                            onKeyDown={e => e.key === 'Enter' && addSkill()}
                                            placeholder="Add a new skill..."
                                            className="w-full pl-14 pr-8 py-4 bg-[var(--theme-bg-alt)] border-2 border-[var(--theme-border)] rounded-2xl text-[14px] font-bold text-[var(--theme-text)] placeholder-[var(--theme-text-muted)]/50 outline-none focus:border-[var(--theme-primary)]/60 transition-all shadow-inner"
                                        />
                                    </div>
                                    <button
                                        onClick={addSkill}
                                        className="px-8 py-4 bg-[var(--theme-text)] text-[var(--theme-bg)] rounded-md text-sm font-bold uppercase tracking-widest hover:bg-[var(--theme-primary)] hover:text-white transition-all flex items-center justify-center gap-2 active:scale-95 shadow-[0_0_10px_rgba(255,255,255,0.1)] hover:shadow-[0_0_15px_rgba(var(--theme-primary-rgb),0.5)]"
                                    >
                                        <FiPlus strokeWidth={3} /> ADD SKILL
                                    </button>
                                </div>

                                {/* Active Capabilities */}
                                <div className="space-y-6">
                                    <p className="text-[11px] font-black uppercase tracking-[0.5em] text-[var(--theme-text-muted)] ml-4 italic opacity-40">ACTIVE_CAPABILITIES [{skills.length}]</p>
                                    {skills.length > 0 ? (
                                        <div className="flex flex-wrap gap-4">
                                            {skills.map(skill => (
                                                <div
                                                    key={skill.id}
                                                    className="flex items-center gap-4 px-8 py-3 bg-[var(--theme-bg-alt)] border-2 border-[var(--theme-border)] rounded-[2rem] group hover:border-[var(--theme-primary)]/40 transition-all"
                                                >
                                                    <span className="text-[11px] font-black uppercase tracking-widest text-[var(--theme-text)] italic">{skill.name}</span>
                                                    <button
                                                        onClick={() => removeSkill(skill.id)}
                                                        className="text-[var(--theme-text-muted)] hover:text-[var(--status-error)] transition-colors"
                                                    >
                                                        <FiX size={14} strokeWidth={4} />
                                                    </button>
                                                </div>
                                            ))}
                                        </div>
                                    ) : (
                                        <div className="py-16 text-center border-2 border-dashed border-[var(--theme-border)] rounded-[3rem] opacity-20">
                                            <p className="text-[11px] font-black uppercase tracking-[0.6em] italic">MATRIX_VACANT</p>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Suggested Matrix */}
                            <div className="bg-[var(--theme-card)] rounded-xl border-2 border-[var(--theme-border)] p-12 md:p-16 shadow-[0_0_20px_rgba(0,0,0,0.5)] space-y-10">
                                <h2 className="text-[11px] font-black uppercase tracking-[0.6em] text-[var(--theme-text-muted)] italic opacity-30">SUGGESTED_FOR_{meta.label}</h2>
                                <div className="flex flex-wrap gap-4">
                                    {meta.suggestedSkills.map(name => {
                                        const already = skills.find(s => s.name.toLowerCase() === name.toLowerCase());
                                        return (
                                            <button
                                                key={name}
                                                onClick={() => addSuggestedSkill(name)}
                                                disabled={!!already}
                                                className={`flex items-center gap-4 px-8 py-4 rounded-[2rem] border-2 text-[10px] font-black uppercase tracking-widest transition-all italic ${already ? 'bg-[var(--theme-bg-alt)] border-[var(--theme-border)] text-[var(--theme-text-muted)] opacity-20 cursor-not-allowed' : 'bg-[var(--theme-bg-alt)] border-[var(--theme-border)] text-[var(--theme-text)] hover:border-[var(--theme-primary)]/40 hover:bg-[var(--theme-card)] group'}`}
                                            >
                                                {already ? <FiCheck size={14} strokeWidth={4} className="text-[var(--status-success)]" /> : <FiZap size={14} className="opacity-40 group-hover:text-[var(--theme-primary)] group-hover:opacity-100 transition-all" />}
                                                {name}
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>
                        </motion.div>
                    )}

                    {/* ── PROJECTS ── */}
                    {activeSection === 'projects' && (
                        <motion.div
                            key="projects"
                            initial={{ opacity: 0, x: 50 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -50 }}
                            className="space-y-12"
                        >
                            <div className="flex items-center justify-between flex-wrap gap-8">
                                <div className="space-y-2">
                                    <h2 className="text-3xl font-black uppercase tracking-tight text-[var(--theme-text)] leading-none">PORTFOLIO PROJECTS</h2>
                                    <p className="text-xs font-bold uppercase tracking-widest text-[var(--theme-text-muted)] opacity-60 px-2">Showcase your work</p>
                                </div>
                                <button
                                    onClick={openAddProject}
                                    className="flex items-center gap-3 px-8 py-4 bg-[var(--theme-text)] text-[var(--theme-bg)] rounded-md text-sm font-bold uppercase tracking-widest hover:bg-[var(--theme-primary)] hover:text-white hover:scale-[1.02] active:scale-95 transition-all shadow-[0_0_10px_rgba(255,255,255,0.1)] hover:shadow-[0_0_15px_rgba(var(--theme-primary-rgb),0.5)] group"
                                >
                                    <FiPlus strokeWidth={3} /> ADD PROJECT
                                </button>
                            </div>

                            {projects.length > 0 ? (
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                                    {projects.map((project, idx) => (
                                        <div
                                            key={project.id}
                                            className="bg-[var(--theme-card)] rounded-xl border-2 border-[var(--theme-border)] p-12 shadow-[0_0_30px_rgba(0,0,0,0.5)] flex flex-col gap-10 group relative overflow-hidden hover:border-[var(--theme-primary)]/50 hover:shadow-[0_0_25px_rgba(var(--theme-primary-rgb),0.15)] transition-all"
                                        >
                                            <div className="absolute top-0 right-0 p-8 flex items-center gap-4 z-10 opacity-0 group-hover:opacity-100 transition-opacity">
                                                 {project.url && (
                                                    <a
                                                        href={project.url}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="w-12 h-12 flex items-center justify-center bg-[var(--theme-bg-alt)] border-2 border-[var(--theme-border)] rounded-2xl hover:text-[var(--theme-primary)] hover:border-[var(--theme-primary)]/40 transition-all shadow-xl"
                                                    >
                                                        <FiExternalLink size={18} />
                                                    </a>
                                                )}
                                                <button
                                                    onClick={() => openEditProject(project, idx)}
                                                    className="w-12 h-12 flex items-center justify-center bg-[var(--theme-bg-alt)] border-2 border-[var(--theme-border)] rounded-2xl hover:text-[var(--theme-primary)] hover:border-[var(--theme-primary)]/40 transition-all shadow-xl"
                                                >
                                                    <FiEdit3 size={18} />
                                                </button>
                                                <button
                                                    onClick={() => removeProject(idx)}
                                                    className="w-12 h-12 flex items-center justify-center bg-[var(--theme-bg-alt)] border-2 border-[var(--theme-border)] rounded-2xl hover:text-[var(--status-error)] hover:border-[var(--status-error)]/40 transition-all shadow-xl"
                                                >
                                                    <FiTrash2 size={18} />
                                                </button>
                                            </div>

                                            <div className="flex items-center gap-6">
                                                <div className={`w-16 h-16 rounded-2xl bg-[var(--theme-bg-alt)] border border-[var(--theme-border)] flex items-center justify-center text-3xl font-black shadow-inner text-[var(--theme-primary)] group-hover:-translate-y-1 transition-transform duration-300`}>
                                                    {project.title[0]}
                                                </div>
                                                <div className="space-y-1">
                                                    <h3 className="text-2xl font-black uppercase tracking-tight text-[var(--theme-text)] leading-none">{project.title}</h3>
                                                </div>
                                            </div>

                                            <p className="text-sm font-medium text-[var(--theme-text-muted)] leading-relaxed tracking-wide opacity-80 line-clamp-3">{project.description || "No description provided."}</p>
                                            
                                            {project.tags?.length > 0 && (
                                                <div className="flex flex-wrap gap-3">
                                                    {project.tags.map(tag => (
                                                        <span key={tag} className="px-5 py-2 bg-[var(--theme-bg-alt)] text-[var(--theme-text-muted)] rounded-xl text-[9px] font-black uppercase tracking-[0.3em] border-2 border-[var(--theme-border)] italic">
                                                            #{tag}
                                                        </span>
                                                    ))}
                                                </div>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div
                                    onClick={openAddProject}
                                    className="bg-[var(--theme-card)] border-4 border-dashed border-[var(--theme-border)] rounded-xl p-24 text-center cursor-pointer hover:border-[var(--theme-primary)]/50 hover:bg-[var(--theme-bg-alt)] transition-all group shadow-sm hover:shadow-[0_0_20px_rgba(var(--theme-primary-rgb),0.1)]"
                                >
                                    <div className="w-24 h-24 bg-[var(--theme-bg-alt)] rounded-[2.5rem] flex items-center justify-center text-[var(--theme-text-muted)] group-hover:text-[var(--theme-primary)] group-hover:scale-110 transition-all mx-auto mb-10 shadow-inner group-hover:shadow-4xl group-hover:rotate-12 border-2 border-[var(--theme-border)]">
                                        <FiPlus size={48} strokeWidth={3} />
                                    </div>
                                    <h5 className="text-2xl font-black uppercase tracking-tighter italic text-[var(--theme-text-muted)] group-hover:text-[var(--theme-text)] transition-colors">MATRIX_EMPTY</h5>
                                    <p className="text-[11px] font-black uppercase tracking-[0.5em] text-[var(--theme-text-muted)] mt-4 italic opacity-30">INITIALIZE_FIRST_ASSET_ENCODING</p>
                                </div>
                            )}
                        </motion.div>
                    )}

                </AnimatePresence>

                {/* Tactical Sync Footer */}
                <div className="flex justify-between items-center pt-8 border-t border-[var(--theme-border)]">
                    <p className="text-xs font-bold uppercase tracking-widest text-[var(--theme-text-muted)] opacity-50">STATUS: READY</p>
                    <button
                        onClick={handleSaveBasics}
                        disabled={saving}
                        className="flex items-center gap-4 px-10 py-5 bg-[var(--theme-primary)] text-white rounded-md text-sm font-bold uppercase tracking-widest hover:bg-[var(--theme-text)] hover:scale-[1.03] active:scale-95 transition-all shadow-[0_0_20px_rgba(var(--theme-primary-rgb),0.4)] group disabled:opacity-50"
                    >
                        {saving ? <FiLoader className="animate-spin" size={24} /> : <FiZap size={24} />}
                        {saving ? 'SAVING...' : 'SAVE PROFILE'}
                    </button>
                </div>
            </main>

            {/* ── ASSET MODAL ── */}
            <AnimatePresence>
                {projectModal.open && (
                    <div className="fixed inset-0 z-[500] flex items-center justify-center p-8">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setProjectModal(p => ({ ...p, open: false }))}
                            className="absolute inset-0 bg-[var(--theme-bg)]/90 backdrop-blur-2xl"
                        />
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: 50, rotateX: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0, rotateX: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 50, rotateX: 20 }}
                            className="bg-[var(--theme-card)] rounded-[5rem] p-16 border-2 border-[var(--theme-border)] shadow-4xl w-full max-w-2xl relative z-10 space-y-12 overflow-hidden"
                        >
                            <div className="absolute top-0 right-0 p-10">
                                <button
                                    onClick={() => setProjectModal(p => ({ ...p, open: false }))}
                                    className="w-14 h-14 bg-[var(--theme-bg-alt)] border-2 border-[var(--theme-border)] rounded-2xl flex items-center justify-center text-[var(--theme-text-muted)] hover:text-[var(--theme-text)] transition-all"
                                >
                                    <FiX size={24} strokeWidth={3} />
                                </button>
                            </div>

                            <div className="space-y-4">
                               <div className="flex items-center gap-3">
                                   <div className="w-1.5 h-6 bg-[var(--theme-primary)] rounded-full" />
                                   <h3 className="text-3xl font-black uppercase tracking-tight text-[var(--theme-text)] leading-none">
                                       {projectModal.mode === 'add' ? 'Add Project' : 'Edit Project'}
                                   </h3>
                               </div>
                            </div>

                            <div className="space-y-8">
                                <InputField label="PROJECT TITLE" placeholder="Project Name" value={projectForm.title} onChange={e => setProjectForm(f => ({ ...f, title: e.target.value }))} icon={<FiTerminal />} />
                                
                                <div className="space-y-3">
                                    <label className="text-xs font-bold uppercase tracking-widest text-[var(--theme-text-muted)] ml-4 opacity-70">DESCRIPTION</label>
                                    <textarea
                                        rows={4}
                                        value={projectForm.description}
                                        onChange={e => setProjectForm(f => ({ ...f, description: e.target.value }))}
                                        placeholder="What was this project about? What was your role?"
                                        className="w-full px-6 py-5 bg-[var(--theme-bg-alt)] border-2 border-[var(--theme-border)] rounded-2xl text-[14px] font-medium text-[var(--theme-text)] placeholder-[var(--theme-text-muted)]/50 outline-none focus:border-[var(--theme-primary)]/60 transition-all resize-none shadow-inner"
                                    />
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    <InputField label="URL LINK" placeholder="https://..." value={projectForm.url} onChange={e => setProjectForm(f => ({ ...f, url: e.target.value }))} icon={<FiLink />} />
                                    <InputField label="TAGS (COMMA SEPARATED)" placeholder="Unity, Mobile, UI" value={projectForm.tags} onChange={e => setProjectForm(f => ({ ...f, tags: e.target.value }))} icon={<FiHash />} />
                                </div>
                            </div>

                            <div className="flex gap-6 pt-4">
                                <button
                                    onClick={() => setProjectModal(p => ({ ...p, open: false }))}
                                    className="flex-1 py-4 bg-[var(--theme-bg-alt)] border-2 border-[var(--theme-border)] rounded-2xl text-sm font-bold uppercase tracking-widest text-[var(--theme-text-muted)] hover:bg-[var(--theme-card)] transition-all"
                                >
                                    CANCEL
                                </button>
                                <button
                                    onClick={saveProject}
                                    className="flex-1 py-4 bg-[var(--theme-text)] text-[var(--theme-bg)] rounded-2xl text-sm font-bold uppercase tracking-widest hover:bg-[var(--theme-primary)] hover:text-white transition-all shadow-md active:scale-95"
                                >
                                    {projectModal.mode === 'add' ? 'ADD PROJECT' : 'UPDATE'}
                                </button>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

            <Footer />
        </div>
    );
};

function InputField({ label, placeholder, value, onChange, icon, type = "text", required = false }) {
    return (
        <div className="space-y-3">
            <label className="text-xs font-bold uppercase tracking-widest text-[var(--theme-text-muted)] ml-4 leading-none opacity-70">
                {label} {required && <span className="text-[var(--status-error)]">*</span>}
            </label>
            <div className="relative group/field">
                <div className="absolute left-6 top-1/2 -translate-y-1/2 text-[var(--theme-text-muted)] opacity-50 transition-all group-hover/field:text-[var(--theme-primary)]">
                    {icon}
                </div>
                <input
                    type={type}
                    value={value}
                    onChange={onChange}
                    placeholder={placeholder}
                    className="w-full pl-14 pr-6 py-4 bg-[var(--theme-bg-alt)] border-2 border-[var(--theme-border)] rounded-2xl text-[14px] font-bold text-[var(--theme-text)] placeholder-[var(--theme-text-muted)]/50 outline-none focus:border-[var(--theme-primary)]/60 hover:border-[var(--theme-primary)]/30 transition-all tracking-wide shadow-inner"
                />
            </div>
        </div>
    );
}

export default EditSubProfile;
