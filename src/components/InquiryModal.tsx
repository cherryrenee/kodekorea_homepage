import React, { useState } from 'react';
import { X, CheckCircle, Loader2 } from 'lucide-react';
import { supabase } from '../lib/supabaseClient';
import './InquiryModal.css';

interface InquiryModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export function InquiryModal({ isOpen, onClose }: InquiryModalProps) {
    const [formData, setFormData] = useState({
        org_type: '',
        org_name: '',
        contact_name: '',
        contact_email: '',
        contact_phone: '',
        purpose: '',
        start_date: '',
        end_date: '',
        education_type: '' as 'Offline' | 'Online' | 'Blended' | ''
    });

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    if (!isOpen) return null;

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleTypeSelect = (type: 'Offline' | 'Online' | 'Blended') => {
        setFormData(prev => ({ ...prev, education_type: type }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        if (!formData.education_type) {
            alert('교육 형태를 선택해주세요.');
            setIsSubmitting(false);
            return;
        }

        try {
            const { error } = await supabase
                .from('inquiries')
                .insert([formData]);

            if (error) throw error;

            setIsSuccess(true);
        } catch (error) {
            console.error('Error submitting inquiry:', error);
            alert('제출 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요.');
            setIsSubmitting(false);
        }
    };

    const handleClose = () => {
        if (isSuccess) {
            setIsSuccess(false);
            setFormData({
                org_type: '',
                org_name: '',
                contact_name: '',
                contact_email: '',
                contact_phone: '',
                purpose: '',
                start_date: '',
                end_date: '',
                education_type: ''
            });
            setIsSubmitting(false);
        }
        onClose();
    };

    return (
        <div className="inquiry-overlay">
            {/* Backdrop */}
            <div
                className="inquiry-backdrop"
                onClick={handleClose}
            />

            {/* Modal Content */}
            <div className="inquiry-modal-content">

                {/* Close Button */}
                <button
                    onClick={handleClose}
                    className="inquiry-close-btn"
                    aria-label="Close modal"
                >
                    <X size={24} />
                </button>

                {isSuccess ? (
                    <div className="inquiry-success-container">
                        <div className="inquiry-success-icon">
                            <CheckCircle size={32} />
                        </div>
                        <h3 className="inquiry-success-title">문의가 접수되었습니다</h3>
                        <p className="inquiry-success-desc">
                            담당자가 내용을 확인 후,<br />
                            입력하신 이메일로 빠르게 연락드리겠습니다.
                        </p>
                        <button
                            onClick={handleClose}
                            className="inquiry-success-btn"
                        >
                            확인
                        </button>
                    </div>
                ) : (
                    <div className="inquiry-body">
                        <h2 className="inquiry-title">제휴 문의</h2>
                        <p className="inquiry-subtitle">기관의 니즈에 딱 맞는 교육 과정을 설계해드립니다.</p>

                        <form onSubmit={handleSubmit} className="inquiry-form">

                            {/* Row 1: Org Info */}
                            <div className="inquiry-row two-cols">
                                <div className="inquiry-group">
                                    <label className="inquiry-label">기관 종류</label>
                                    <input
                                        name="org_type"
                                        value={formData.org_type}
                                        onChange={handleChange}
                                        placeholder="예: 기업, 대학교, 공공기관"
                                        className="inquiry-input"
                                        required
                                    />
                                </div>
                                <div className="inquiry-group">
                                    <label className="inquiry-label">기관명</label>
                                    <input
                                        name="org_name"
                                        value={formData.org_name}
                                        onChange={handleChange}
                                        placeholder="기관명을 입력해주세요"
                                        className="inquiry-input"
                                        required
                                    />
                                </div>
                            </div>

                            {/* Row 2: Contact Info */}
                            <div className="inquiry-row three-cols">
                                <div className="inquiry-group">
                                    <label className="inquiry-label">담당자명</label>
                                    <input
                                        name="contact_name"
                                        value={formData.contact_name}
                                        onChange={handleChange}
                                        className="inquiry-input"
                                        required
                                    />
                                </div>
                                <div className="inquiry-group">
                                    <label className="inquiry-label">이메일</label>
                                    <input
                                        name="contact_email"
                                        type="email"
                                        value={formData.contact_email}
                                        onChange={handleChange}
                                        className="inquiry-input"
                                        required
                                    />
                                </div>
                                <div className="inquiry-group">
                                    <label className="inquiry-label">전화번호</label>
                                    <input
                                        name="contact_phone"
                                        type="tel"
                                        value={formData.contact_phone}
                                        onChange={handleChange}
                                        className="inquiry-input"
                                        required
                                    />
                                </div>
                            </div>

                            {/* Row 3: Purpose */}
                            <div className="inquiry-group">
                                <label className="inquiry-label">수강 목적</label>
                                <textarea
                                    name="purpose"
                                    value={formData.purpose}
                                    onChange={handleChange}
                                    placeholder="교육의 주된 목적이나 특별히 필요한 내용을 적어주세요"
                                    className="inquiry-textarea"
                                    required
                                />
                            </div>

                            {/* Row 4: Dates */}
                            <div className="inquiry-row two-cols">
                                <div className="inquiry-group">
                                    <label className="inquiry-label">희망 시작일</label>
                                    <input
                                        name="start_date"
                                        type="date"
                                        value={formData.start_date}
                                        onChange={handleChange}
                                        className="inquiry-input"
                                        required
                                    />
                                </div>
                                <div className="inquiry-group">
                                    <label className="inquiry-label">희망 종료일</label>
                                    <input
                                        name="end_date"
                                        type="date"
                                        value={formData.end_date}
                                        onChange={handleChange}
                                        className="inquiry-input"
                                        required
                                    />
                                </div>
                            </div>

                            {/* Row 5: Education Type */}
                            <div className="inquiry-group">
                                <label className="inquiry-label">교육 형태</label>
                                <div className="inquiry-type-group">
                                    {['Offline', 'Online', 'Blended'].map((type) => (
                                        <button
                                            key={type}
                                            type="button"
                                            onClick={() => handleTypeSelect(type as any)}
                                            className={`inquiry-type-btn ${formData.education_type === type ? 'active' : ''}`}
                                        >
                                            {type === 'Offline' ? '오프라인' : type === 'Online' ? '온라인' : '블렌디드'}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Submit Button */}
                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="inquiry-submit-btn"
                            >
                                {isSubmitting ? (
                                    <>
                                        <Loader2 className="animate-spin" size={20} />
                                        제출 중...
                                    </>
                                ) : (
                                    '문의 제출하기'
                                )}
                            </button>

                        </form>
                    </div>
                )}
            </div>
        </div>
    );
}
