import React, { useState, useEffect, useRef } from 'react';
import { supabase } from '../lib/supabaseClient';
import { Upload, Trash2, Plus, Calendar, Save, Loader2, Image as ImageIcon, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import './AdminProgram.css';

interface Program {
    id: number;
    title: string;
    status: 'recruiting' | 'closed' | 'upcoming';
    image_url: string; // Comma separated URLs
    description: string;
    period_start: string;
    period_end: string;
    target_audience: string;
    application_url?: string; // New field
    created_at?: string;
}

export function AdminProgramPage() {
    const navigate = useNavigate();
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [password, setPassword] = useState('');

    // Data State
    const [programs, setPrograms] = useState<Program[]>([]);
    const [loading, setLoading] = useState(false);

    // Form State
    const [editMode, setEditMode] = useState<number | null>(null); // null means adding new
    const [formData, setFormData] = useState<Partial<Program>>({
        title: '',
        status: 'recruiting',
        description: '',
        period_start: '',
        period_end: '',
        target_audience: '',
        image_url: '',
        application_url: '' // Initialize
    });

    // Multiple Images State
    const [uploadedImages, setUploadedImages] = useState<string[]>([]);

    // Image Upload State
    const [uploading, setUploading] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    // Image Preview State
    const [previewImage, setPreviewImage] = useState<string | null>(null);

    // Login Logic (Shared across admin pages for MVP)
    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        if (password === 'admin1234') {
            sessionStorage.setItem('isAdmin', 'true');
            setIsAuthenticated(true);
        } else {
            alert('비밀번호가 틀렸습니다.');
        }
    };

    // Fetch Programs
    const fetchPrograms = async () => {
        setLoading(true);
        const { data, error } = await supabase
            .from('programs')
            .select('*')
            .order('created_at', { ascending: false });

        if (data) setPrograms(data);
        setLoading(false);
    };

    useEffect(() => {
        const adminSession = sessionStorage.getItem('isAdmin');
        if (adminSession === 'true') {
            setIsAuthenticated(true);
        }
    }, []);

    useEffect(() => {
        if (isAuthenticated) fetchPrograms();
    }, [isAuthenticated]);

    // Form Handlers
    const resetForm = () => {
        setEditMode(null);
        setFormData({
            title: '',
            status: 'recruiting',
            description: '',
            period_start: '',
            period_end: '',
            target_audience: '',
            image_url: '',
            application_url: ''
        });
        setUploadedImages([]);
    };

    const handleSelectProgram = (program: Program) => {
        setEditMode(program.id);
        setFormData(program);
        // Split comma-separated URLs
        if (program.image_url) {
            setUploadedImages(program.image_url.split(',').filter(url => url.trim() !== ''));
        } else {
            setUploadedImages([]);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    // Image Upload Handler (Multiple)
    const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        if (!e.target.files || e.target.files.length === 0) return;

        setUploading(true);
        const newImages: string[] = [];

        // Loop through all selected files
        for (let i = 0; i < e.target.files.length; i++) {
            const file = e.target.files[i];
            const fileExt = file.name.split('.').pop();
            const fileName = `${Date.now()}_${Math.random().toString(36).substr(2, 9)}.${fileExt}`;
            const filePath = `${fileName}`;

            const { error: uploadError } = await supabase.storage
                .from('program_images')
                .upload(filePath, file);

            if (uploadError) {
                console.error('Upload failed:', uploadError);
                continue; // Skip failed uploads
            }

            const { data } = supabase.storage
                .from('program_images')
                .getPublicUrl(filePath);

            newImages.push(data.publicUrl);
        }

        setUploadedImages(prev => [...prev, ...newImages]);
        setUploading(false);

        // Reset input so same files can be selected again if needed
        if (fileInputRef.current) fileInputRef.current.value = '';
    };

    const handleRemoveImage = (indexToRemove: number) => {
        setUploadedImages(prev => prev.filter((_, index) => index !== indexToRemove));
    };

    // Submit Handler
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!formData.title) return alert('프로그램 제목을 입력해주세요.');

        // Update formData.image_url with joined string
        const finalData = {
            ...formData,
            image_url: uploadedImages.join(',')
        };

        setUploading(true);

        if (editMode) {
            // Update
            const { error } = await supabase
                .from('programs')
                .update(finalData)
                .eq('id', editMode);

            if (error) alert('수정 실패: ' + error.message);
            else alert('수정되었습니다.');
        } else {
            // Insert
            const { error } = await supabase
                .from('programs')
                .insert([finalData]);

            if (error) alert('등록 실패: ' + error.message);
            else alert('등록되었습니다.');
        }

        setUploading(false);
        fetchPrograms();
        resetForm();
    };

    const handleDelete = async (id: number) => {
        if (!window.confirm('정말 삭제하시겠습니까?')) return;

        const { error } = await supabase
            .from('programs')
            .delete()
            .eq('id', id);

        if (error) alert('삭제 실패');
        else fetchPrograms();

        if (editMode === id) resetForm();
    };

    if (!isAuthenticated) {
        return (
            <div className="admin-program-layout" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <div style={{ background: '#1e293b', padding: '2rem', borderRadius: '1rem', width: '400px', border: '1px solid #334155' }}>
                    <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <h2 style={{ textAlign: 'center', margin: 0 }}>Admin Login</h2>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Enter Password"
                            style={{ padding: '0.8rem', borderRadius: '0.5rem', border: '1px solid #475569', background: '#0f172a', color: 'white' }}
                        />
                        <button type="submit" style={{ padding: '0.8rem', background: '#2563eb', color: 'white', border: 'none', borderRadius: '0.5rem', cursor: 'pointer' }}>
                            Access
                        </button>
                    </form>
                </div>
            </div>
        );
    }

    return (
        <div className="admin-program-layout">
            <div className="program-container">
                {/* Header */}
                <div className="program-header">
                    <div className="program-title">
                        <h1>프로그램 모집 관리</h1>
                        <p>웹사이트에 노출되는 프로그램 모집 공고를 관리합니다.</p>
                    </div>
                    <div className="nav-btn-group">
                        <button onClick={() => navigate('/admin/inquiries')} className="btn-delete" style={{ background: 'transparent', color: '#94a3b8', border: '1px solid #475569' }}>
                            제휴 문의 관리
                        </button>
                    </div>
                </div>

                <div className="program-content-grid">
                    {/* Left: Sidebar List */}
                    <div className="program-list-sidebar">
                        <div className="sidebar-title">
                            <span>등록된 프로그램 ({programs.length})</span>
                            <button onClick={resetForm} className="add-new-btn-small">
                                <Plus size={14} /> New
                            </button>
                        </div>
                        <div className="program-list-scroll">
                            {programs.map(prog => (
                                <div
                                    key={prog.id}
                                    className={`program-list-item ${editMode === prog.id ? 'active' : ''}`}
                                    onClick={() => handleSelectProgram(prog)}
                                >
                                    <span className={`item-status status-${prog.status}`}>
                                        {prog.status === 'recruiting' ? '모집중' : prog.status === 'upcoming' ? '예정' : '마감'}
                                    </span>
                                    <div className="item-title">{prog.title}</div>
                                    <div className="item-date">{prog.period_start} ~ {prog.period_end}</div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right: Editor Form */}
                    <div className="editor-container">
                        <div className="editor-header">
                            <h2>{editMode ? '프로그램 수정' : '새 프로그램 등록'}</h2>
                            {editMode && (
                                <button onClick={() => handleDelete(editMode)} className="btn-delete">
                                    <Trash2 size={16} /> 삭제
                                </button>
                            )}
                        </div>

                        <form onSubmit={handleSubmit} className="form-grid">

                            {/* Image Upload Area */}
                            <div className="form-group">
                                <label>포스터 이미지 (여러 장 선택 가능)</label>

                                {/* Upload Button Area */}
                                <div
                                    className="image-upload-area"
                                    onClick={() => fileInputRef.current?.click()}
                                    style={{ minHeight: '120px', marginBottom: '1rem' }}
                                >
                                    <input
                                        type="file"
                                        ref={fileInputRef}
                                        className="hidden-file-input"
                                        accept="image/*"
                                        multiple
                                        onChange={handleImageUpload}
                                    />
                                    <div className="upload-placeholder">
                                        <Upload size={24} />
                                        <span>Click to Add Images</span>
                                    </div>
                                </div>

                                {/* Preview Grid */}
                                {uploadedImages.length > 0 && (
                                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(100px, 1fr))', gap: '1rem' }}>
                                        {uploadedImages.map((url, idx) => (
                                            <div
                                                key={idx}
                                                style={{ position: 'relative', aspectRatio: '1', border: '1px solid #334155', borderRadius: '0.5rem', overflow: 'hidden', cursor: 'zoom-in' }}
                                                onClick={() => setPreviewImage(url)}
                                            >
                                                <img src={url} alt={`preview-${idx}`} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                                <button
                                                    type="button"
                                                    onClick={(e) => { e.stopPropagation(); handleRemoveImage(idx); }}
                                                    style={{
                                                        position: 'absolute',
                                                        top: '4px',
                                                        right: '4px',
                                                        background: 'rgba(0,0,0,0.7)',
                                                        color: '#ef4444',
                                                        border: 'none',
                                                        borderRadius: '50%',
                                                        width: '24px',
                                                        height: '24px',
                                                        display: 'flex',
                                                        alignItems: 'center',
                                                        justifyContent: 'center',
                                                        cursor: 'pointer',
                                                        zIndex: 10
                                                    }}
                                                >
                                                    <Trash2 size={14} />
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>

                            <div className="form-group">
                                <label>프로그램 제목</label>
                                <input
                                    type="text"
                                    name="title"
                                    value={formData.title || ''}
                                    onChange={handleChange}
                                    className="form-input"
                                    placeholder="예: [국비무료] 프론트엔드 개발자 양성과정 5기"
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label>신청 링크 (URL)</label>
                                <input
                                    type="url"
                                    name="application_url"
                                    value={formData.application_url || ''}
                                    onChange={handleChange}
                                    className="form-input"
                                    placeholder="예: https://forms.google.com/..."
                                />
                                <p style={{ fontSize: '0.8rem', color: '#94a3b8', marginTop: '0.3rem' }}>* 입력 시 '지원하기' 버튼 클릭 시 해당 링크로 이동합니다. (비워두면 알림창만 뜸)</p>
                            </div>

                            <div className="form-row-2">
                                <div className="form-group">
                                    <label>모집 기간 (시작)</label>
                                    <input
                                        type="date"
                                        name="period_start"
                                        value={formData.period_start || ''}
                                        onChange={handleChange}
                                        className="form-input"
                                    />
                                </div>
                                <div className="form-group">
                                    <label>모집 기간 (종료)</label>
                                    <input
                                        type="date"
                                        name="period_end"
                                        value={formData.period_end || ''}
                                        onChange={handleChange}
                                        className="form-input"
                                    />
                                </div>
                            </div>

                            <div className="form-row-2">
                                <div className="form-group">
                                    <label>상태(Status)</label>
                                    <select
                                        name="status"
                                        value={formData.status}
                                        onChange={handleChange}
                                        className="form-select"
                                    >
                                        <option value="recruiting">모집중 (Recruiting)</option>
                                        <option value="upcoming">오픈 예정 (Upcoming)</option>
                                        <option value="closed">마감 (Closed)</option>
                                    </select>
                                </div>
                                <div className="form-group">
                                    <label>모집 대상</label>
                                    <input
                                        type="text"
                                        name="target_audience"
                                        value={formData.target_audience || ''}
                                        onChange={handleChange}
                                        className="form-input"
                                        placeholder="예: 전공 무관, 대학 졸업 예정자"
                                    />
                                </div>
                            </div>

                            <div className="form-group">
                                <label>상세 설명 (줄바꿈 가능)</label>
                                <textarea
                                    name="description"
                                    rows={5}
                                    value={formData.description || ''}
                                    onChange={handleChange}
                                    className="form-textarea"
                                    placeholder="프로그램의 특징이나 혜택 등을 입력하세요."
                                />
                            </div>

                            <button type="submit" className="submit-btn" disabled={uploading}>
                                {uploading ? <Loader2 className="spin-anim" /> : <><Save size={18} /> 저장하기</>}
                            </button>

                        </form>
                    </div>
                </div>
            </div>

            {/* Image Preview Modal */}
            {previewImage && (
                <div
                    style={{
                        position: 'fixed',
                        inset: 0,
                        background: 'rgba(0,0,0,0.9)',
                        zIndex: 9999,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'zoom-out'
                    }}
                    onClick={() => setPreviewImage(null)}
                >
                    <img
                        src={previewImage}
                        alt="Full Preview"
                        style={{
                            maxWidth: '90vw',
                            maxHeight: '90vh',
                            objectFit: 'contain',
                            borderRadius: '0.5rem',
                            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)'
                        }}
                    />
                    <button
                        style={{
                            position: 'absolute',
                            top: '20px',
                            right: '20px',
                            background: 'transparent',
                            border: 'none',
                            color: 'white',
                            cursor: 'pointer'
                        }}
                    >
                        <X size={32} />
                    </button>
                </div>
            )}
        </div>
    );
}
