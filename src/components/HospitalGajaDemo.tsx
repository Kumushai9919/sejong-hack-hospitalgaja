"use client";

import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { translations, languageNames, languageFlags, koreanKeys, type Language } from '@/src/lib/i18n';
import { pdf } from '@react-pdf/renderer';
import { RequestFormPdf, registerKoreanFont } from '@/src/pdf/RequestFormPdf';
import { formatDateYYYYMMDD, formatDateKorean } from '@/src/utils/dateUtils';

type TooltipField = 'arc' | 'insurance_type' | 'dob' | null;

interface FormData {
    name: string;
    dob: string;
    phone: string;
    arc: string;
    insurance_type: string;
    address: string;
    symptom: string;
}

const HospitalGajaDemo = () => {
    const [pluginEnabled, setPluginEnabled] = useState(false);
    const [language, setLanguage] = useState<Language>('en');
    const [showTooltip, setShowTooltip] = useState<TooltipField>(null);
    const [submittedPayload, setSubmittedPayload] = useState<Record<string, string> | null>(null);
    const [pdfUrl, setPdfUrl] = useState<string | null>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);
    const [showForm, setShowForm] = useState(false);
    const [formData, setFormData] = useState<FormData>({
        name: '',
        dob: '',
        phone: '',
        arc: '',
        insurance_type: '',
        address: '',
        symptom: ''
    });
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    // Cleanup PDF URL when component unmounts or when we explicitly close the modal
    useEffect(() => {
        return () => {
            if (pdfUrl) {
                URL.revokeObjectURL(pdfUrl);
            }
        };
    }, [pdfUrl]);

    const currentLang = pluginEnabled ? language : 'ko';
    const t = translations[currentLang];

    // Memoized change handlers to prevent input re-creation
    const handleChange = useCallback((field: keyof FormData) => {
        return (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
            setFormData(prev => ({ ...prev, [field]: e.target.value }));
        };
    }, []);

    const handleSubmit = useCallback(async (e: React.FormEvent) => {
        e.preventDefault();

        setIsSubmitting(true);

        // Build payload using Korean keys ONLY
        const payload: Record<string, string> = {
            [koreanKeys.name]: formData.name || 'John Smith',
            [koreanKeys.dob]: formData.dob || '1995-03-15',
            [koreanKeys.phone]: formData.phone || '010-1234-5678',
            [koreanKeys.arc]: formData.arc || '950315-5123456',
            [koreanKeys.insurance_type]: formData.insurance_type || translations.ko.insuranceOptions[0],
            [koreanKeys.address]: formData.address || 'Gangnam-gu, Seoul',
            [koreanKeys.symptom]: formData.symptom || 'Headache and fever',
        };

        // Generate PDF
        try {
            // Register Korean font first
            await registerKoreanFont();

            // Translate fields to Korean using ChatGPT API
            const translateText = async (text: string) => {
                if (!text || /[\u3131-\uD79D]/.test(text)) return text;
                try {
                    const res = await fetch('/api/translate', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ text }),
                    });
                    const data = await res.json();
                    return data.translation || text;
                } catch {
                    return text;
                }
            };

            const [translatedAddress, translatedSymptom] = await Promise.all([
                translateText(formData.address || 'Gangnam-gu, Seoul'),
                translateText(formData.symptom || 'Headache and fever'),
            ]);

            const pdfData = {
                name: formData.name || 'John Smith',
                dob: formData.dob || '1995-03-15',
                phone: formData.phone || '010-1234-5678',
                arc: formData.arc || '950315-5123456',
                insurance_type: formData.insurance_type || translations.ko.insuranceOptions[0],
                address: translatedAddress,
                symptom: translatedSymptom,
            };

            const date = formatDateKorean();
            const blob = await pdf(<RequestFormPdf data={pdfData} date={date} />).toBlob();

            // Create PDF URL for later use
            const url = URL.createObjectURL(blob);
            setPdfUrl(url);

            // Show success message first
            setIsSubmitting(false);
            setShowSuccess(true);

            // After 1.5 seconds, show the modal with data
            setTimeout(() => {
                setShowSuccess(false);
                setSubmittedPayload(payload);
            }, 1500);

        } catch (error) {
            console.error('PDF generation failed:', error);
            setIsSubmitting(false);
            alert(`PDF generation failed: ${error instanceof Error ? error.message : 'Unknown error'}. Please check the console for details.`);
        }
    }, [formData, language]);



    const InfoTooltip = ({ field, children }: { field: TooltipField; children: React.ReactNode }) => (
        <div className="relative inline-block ml-2">
            <button
                type="button"
                onClick={(e) => {
                    e.preventDefault();
                    setShowTooltip(showTooltip === field ? null : field);
                }}
                onMouseDown={(e) => e.preventDefault()}
                className="w-5 h-5 rounded-full bg-gradient-to-br from-teal-400 to-emerald-500 text-white text-xs font-bold flex items-center justify-center hover:scale-110 transition-transform shadow-md flex-shrink-0"
                style={{ fontSize: '11px' }}
            >
                i
            </button>
            {showTooltip === field && (
                <div className="absolute left-8 top-0 w-80 p-4 bg-white rounded-xl shadow-2xl border border-gray-100 z-50 animate-fadeIn">
                    <div className="absolute -left-2 top-2 w-4 h-4 bg-white border-l border-t border-gray-100 transform -rotate-45"></div>
                    <p className="text-sm text-gray-700 leading-relaxed">{children}</p>
                </div>
            )}
        </div>
    );

  if (!mounted) return null;

  return (
    <div className="h-screen flex flex-col overflow-hidden bg-slate-900">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@400;500;600;700&display=swap');
        * { font-family: 'Noto Sans KR', sans-serif; box-sizing: border-box; }
        .form-transition { transition: all 0.3s ease; }
        
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        .animate-fadeIn {
          animation: fadeIn 0.2s ease-out;
        }
        
        .animate-slideUp {
          animation: slideUp 0.3s ease-out;
        }
      `}</style>

      {/* Demo Control Bar - Always Visible */}
      <div className="flex-shrink-0 bg-slate-800 border-b border-slate-700 z-50">
        <div className="px-4 py-3">
          <div className="flex items-center justify-between gap-4 flex-wrap">
            {/* Logo & Title */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-teal-400 to-emerald-500 rounded-xl flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-lg">H</span>
              </div>
              <div>
                <div className="font-bold text-white text-sm sm:text-base">HospitalGaja Demo</div>
                <div className="text-xs text-slate-400">Toggle to see real-time changes ↗</div>
              </div>
            </div>

            {/* Toggle Switch - Prominent */}
            <div className="flex items-center gap-3 bg-slate-700/50 rounded-full px-4 py-2">
              <span className={`text-sm font-semibold transition-colors ${!pluginEnabled ? 'text-red-400' : 'text-slate-500'}`}>
                ❌ OFF
              </span>
              <button
                type="button"
                onClick={() => setPluginEnabled(!pluginEnabled)}
                className={`relative w-16 h-8 rounded-full transition-all duration-300 ${
                  pluginEnabled 
                    ? 'bg-gradient-to-r from-teal-500 to-emerald-500 shadow-lg shadow-teal-500/30' 
                    : 'bg-slate-600'
                }`}
              >
                <div className={`absolute top-1 w-6 h-6 bg-white rounded-full shadow-md transition-transform duration-300 ${
                  pluginEnabled ? 'translate-x-9' : 'translate-x-1'
                }`}></div>
              </button>
              <span className={`text-sm font-semibold transition-colors ${pluginEnabled ? 'text-emerald-400' : 'text-slate-500'}`}>
                ✅ ON
              </span>
              
              {pluginEnabled && (
                <div className="hidden sm:flex items-center gap-2 ml-2 text-emerald-400 text-sm animate-pulse">
                  <div className="w-2 h-2 bg-emerald-400 rounded-full"></div>
                  Active
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 overflow-hidden relative">
        {/* Hospital Website Background */}
        <div className="absolute inset-0 bg-slate-100 overflow-auto">
          {/* Hospital Header */}
          <header className="bg-white border-b border-gray-200 shadow-sm">
            <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-teal-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold">S</span>
                </div>
                <div>
                  <div className="text-xl font-bold text-teal-700">서울중앙병원</div>
                  <div className="text-xs text-gray-500">SEOUL CENTRAL HOSPITAL</div>
                </div>
              </div>
              <nav className="hidden md:flex gap-6 text-sm text-gray-600">
                <span>진료과</span>
                <span>이용안내</span>
                <span>병원소개</span>
              </nav>
            </div>
          </header>

          {/* Hero */}
          <section className="h-48 sm:h-64 bg-gradient-to-br from-slate-700 to-slate-800 relative overflow-hidden">
            <div className="absolute inset-0 opacity-20">
              <div className="absolute top-10 right-20 w-40 h-40 bg-teal-400 rounded-full blur-3xl"></div>
            </div>
            <div className="relative max-w-6xl mx-auto px-4 h-full flex items-center">
              <div className="text-white">
                <h1 className="text-2xl sm:text-3xl font-light">두렵지 않을 <span className="font-bold text-teal-300">'시간'</span>을</h1>
                <h2 className="text-xl sm:text-2xl font-light mt-1">만들어 갑니다</h2>
              </div>
            </div>
          </section>

          {/* Cards */}
          <section className="py-8 px-4">
            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-yellow-50 rounded-xl p-5 border border-yellow-200">
                <h3 className="font-bold text-gray-800 mb-2">첫 진료 예약</h3>
                <p className="text-sm text-gray-600 mb-4">전문 상담사가 도와드립니다.</p>
                <button 
                  type="button"
                  onClick={() => setShowForm(true)} 
                  className="w-full bg-yellow-500 text-white py-2.5 rounded-lg font-medium"
                >
                  예약 신청
                </button>
              </div>
              <div className="bg-white rounded-xl p-5 border border-gray-200">
                <h3 className="font-bold text-gray-800 mb-2">온라인 진료예약</h3>
                <p className="text-sm text-gray-600 mb-4">쉽고 빠르게 예약하세요.</p>
                <button 
                  type="button"
                  onClick={() => setShowForm(true)} 
                  className="w-full border-2 border-teal-500 text-teal-600 py-2.5 rounded-lg font-medium"
                >
                  외래진료 예약
                </button>
              </div>
              <div className="bg-orange-50 rounded-xl p-5 border border-orange-200">
                <h3 className="font-bold text-orange-600 mb-2">증명서 발급</h3>
                <p className="text-sm text-gray-600 mb-4">온라인으로 발급받으세요.</p>
                <button type="button" className="w-full bg-orange-500 text-white py-2.5 rounded-lg font-medium">
                  발급하기
                </button>
              </div>
            </div>
          </section>
        </div>

        {/* Form Modal Overlay */}
        {showForm && (
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm z-40 overflow-auto" onClick={() => setShowForm(false)}>
            <div className="min-h-full flex items-start sm:items-center justify-center p-4 py-6">
              <div 
                className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl form-transition"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Plugin Header - Only when ON */}
                {pluginEnabled && (
                  <div className="bg-gradient-to-r from-teal-500 to-emerald-500 text-white px-4 py-3 rounded-t-2xl form-transition">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center">
                          <span className="text-teal-500 font-bold text-xs">H</span>
                        </div>
                        <span className="font-semibold text-sm">HospitalGaja</span>
                        <div className="w-2 h-2 bg-green-300 rounded-full animate-pulse"></div>
                      </div>
                      <div className="flex gap-1 bg-white/20 rounded-lg p-1">
                        {Object.entries(languageFlags).map(([code, flag]) => (
                          <button
                            key={code}
                            type="button"
                            onClick={() => setLanguage(code as Language)}
                            className={`px-2 py-1 rounded text-xs font-medium transition-all ${
                              language === code 
                                ? 'bg-white text-teal-600 shadow' 
                                : 'text-white/90 hover:bg-white/20'
                            }`}
                          >
                            {flag} <span className="hidden sm:inline">{languageNames[code as Language]}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* Form Header */}
                <div className={`bg-teal-600 text-white px-4 py-4 flex justify-between items-start ${!pluginEnabled ? 'rounded-t-2xl' : ''}`}>
                  <div>
                    <h2 className="text-xl font-bold">{t.title}</h2>
                    <p className="text-teal-100 text-sm">{t.subtitle}</p>
                  </div>
                  <button 
                    type="button"
                    onClick={() => setShowForm(false)}
                    className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center hover:bg-white/30"
                  >
                    ✕
                  </button>
                </div>

                {/* Form Fields */}
                <form onSubmit={handleSubmit} className="px-4 py-5 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Name */}
                    <div>
                      <label className="flex items-center text-sm font-semibold text-gray-700 mb-1.5">
                        {t.name} <span className="text-red-500 ml-1">*</span>
                        {pluginEnabled && currentLang !== 'ko' && <span className="ml-2 text-xs text-gray-400 font-normal">(이름)</span>}
                      </label>
                      <input 
                        type="text"
                        value={formData.name}
                        onChange={handleChange('name')}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2.5 focus:ring-2 focus:ring-teal-500 focus:border-transparent text-gray-900" 
                        placeholder={t.placeholders.name}
                      />
                    </div>

                    {/* DOB */}
                    <div>
                      <label className="flex items-center text-sm font-semibold text-gray-700 mb-1.5 flex-wrap">
                        {t.dob} <span className="text-red-500 ml-1">*</span>
                        {pluginEnabled && currentLang !== 'ko' && (
                          <>
                            <span className="ml-2 text-xs text-gray-400 font-normal">(생년월일)</span>
                            <InfoTooltip field="dob">{t.tooltips?.dob}</InfoTooltip>
                          </>
                        )}
                      </label>
                      <input 
                        type="text"
                        value={formData.dob}
                        onChange={handleChange('dob')}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2.5 focus:ring-2 focus:ring-teal-500 focus:border-transparent text-gray-900" 
                        placeholder={t.placeholders.dob}
                      />
                    </div>

                    {/* Phone */}
                    <div>
                      <label className="flex items-center text-sm font-semibold text-gray-700 mb-1.5">
                        {t.phone} <span className="text-red-500 ml-1">*</span>
                        {pluginEnabled && currentLang !== 'ko' && <span className="ml-2 text-xs text-gray-400 font-normal">(연락처)</span>}
                      </label>
                      <input 
                        type="text"
                        value={formData.phone}
                        onChange={handleChange('phone')}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2.5 focus:ring-2 focus:ring-teal-500 focus:border-transparent text-gray-900" 
                        placeholder={t.placeholders.phone}
                      />
                    </div>

                    {/* Address */}
                    <div>
                      <label className="flex items-center text-sm font-semibold text-gray-700 mb-1.5">
                        {t.address}
                        {pluginEnabled && currentLang !== 'ko' && <span className="ml-2 text-xs text-gray-400 font-normal">(주소)</span>}
                      </label>
                      <input 
                        type="text"
                        value={formData.address}
                        onChange={handleChange('address')}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2.5 focus:ring-2 focus:ring-teal-500 focus:border-transparent text-gray-900" 
                        placeholder={t.placeholders.address}
                      />
                    </div>
                  </div>

                  {/* ARC Number */}
                  <div>
                    <label className="flex items-center text-sm font-semibold text-gray-700 mb-1.5 flex-wrap">
                      {t.arc} <span className="text-red-500 ml-1">*</span>
                      {pluginEnabled && currentLang !== 'ko' && (
                        <>
                          <span className="ml-2 text-xs text-gray-400 font-normal">(외국인등록번호)</span>
                          <InfoTooltip field="arc">{t.tooltips?.arc}</InfoTooltip>
                        </>
                      )}
                    </label>
                    <input 
                      type="text"
                      value={formData.arc}
                      onChange={handleChange('arc')}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2.5 focus:ring-2 focus:ring-teal-500 focus:border-transparent text-gray-900" 
                      placeholder={t.placeholders.arc}
                    />
                    {pluginEnabled && currentLang !== 'ko' && (
                      <div className="mt-2 flex items-center gap-2 text-sm text-teal-600 bg-teal-50 px-3 py-2 rounded-lg">
                        💡 Find this 13-digit number on the back of your ARC card
                      </div>
                    )}
                  </div>

                  {/* Insurance */}
                  <div>
                    <label className="flex items-center text-sm font-semibold text-gray-700 mb-1.5 flex-wrap">
                      {t.insurance_type} <span className="text-red-500 ml-1">*</span>
                      {pluginEnabled && currentLang !== 'ko' && (
                        <>
                          <span className="ml-2 text-xs text-gray-400 font-normal">(보험구분)</span>
                          <InfoTooltip field="insurance_type">{t.tooltips?.insurance_type}</InfoTooltip>
                        </>
                      )}
                    </label>
                    <select 
                      value={formData.insurance_type}
                      onChange={handleChange('insurance_type')}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2.5 focus:ring-2 focus:ring-teal-500 focus:border-transparent bg-white text-gray-900"
                    >
                      <option value="">{currentLang === 'ko' ? '선택하세요' : 'Select an option'}</option>
                      {t.insuranceOptions.map((opt, i) => (
                        <option key={i} value={opt}>{opt}</option>
                      ))}
                    </select>
                  </div>

                  {/* Symptoms */}
                  <div>
                    <label className="flex items-center text-sm font-semibold text-gray-700 mb-1.5">
                      {t.symptom} <span className="text-red-500 ml-1">*</span>
                      {pluginEnabled && currentLang !== 'ko' && <span className="ml-2 text-xs text-gray-400 font-normal">(증상)</span>}
                    </label>
                    <textarea 
                      value={formData.symptom}
                      onChange={handleChange('symptom')}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2.5 focus:ring-2 focus:ring-teal-500 focus:border-transparent resize-none text-gray-900" 
                      rows={3}
                      placeholder={t.placeholders.symptom}
                    ></textarea>
                  </div>

                  {/* Privacy Note */}
                  {pluginEnabled && (
                    <div className="flex items-center gap-2 text-xs text-gray-500 bg-gray-50 px-3 py-2 rounded-lg">
                      🔒 Data submitted in original Korean format • No data stored by plugin
                    </div>
                  )}

                  {/* Buttons */}
                  <div className="flex gap-3 pt-2">
                    <button 
                      type="button"
                      onClick={() => setShowForm(false)}
                      className="flex-1 py-3 border border-gray-300 text-gray-600 rounded-lg font-semibold hover:bg-gray-50"
                    >
                      {t.cancel}
                    </button>
                    <button 
                      type="submit"
                      className="flex-1 bg-teal-500 text-white py-3 font-semibold rounded-lg hover:bg-teal-600"
                    >
                      {t.submit}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* User Feedback - Fixed Position */}
      {showForm && (
        <div className="fixed bottom-4 left-4 z-50 space-y-2 max-w-[200px]">
          {!pluginEnabled ? (
            <>
              <div className="flex items-center gap-2 bg-red-100 text-red-700 px-3 py-2 rounded-lg text-xs shadow-lg border border-red-200">
                😰 "What is 외국인등록번호?"
              </div>
              <div className="flex items-center gap-2 bg-red-100 text-red-700 px-3 py-2 rounded-lg text-xs shadow-lg border border-red-200">
                🤔 "Which insurance?"
              </div>
            </>
          ) : (
            <>
              <div className="flex items-center gap-2 bg-emerald-100 text-emerald-700 px-3 py-2 rounded-lg text-xs shadow-lg border border-emerald-200">
                ✅ "Now I understand!"
              </div>
              <div className="flex items-center gap-2 bg-emerald-100 text-emerald-700 px-3 py-2 rounded-lg text-xs shadow-lg border border-emerald-200">
                ⚡ "Done in 2 minutes!"
              </div>
            </>
          )}
        </div>
      )}

      {/* Loading Modal */}
      {isSubmitting && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 animate-fadeIn">
          <div className="bg-white rounded-2xl p-8 shadow-2xl max-w-md w-full mx-4 animate-slideUp">
            <div className="flex flex-col items-center gap-4">
              <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
              <h3 className="text-xl font-semibold text-gray-800">Generating PDF...</h3>
              <p className="text-gray-600 text-center">Please wait while we create your hospital intake form</p>
            </div>
          </div>
        </div>
      )}

      {/* Success Modal */}
      {showSuccess && !submittedPayload && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 animate-fadeIn">
          <div className="bg-white rounded-2xl p-8 shadow-2xl max-w-md w-full mx-4 animate-slideUp">
            <div className="flex flex-col items-center gap-4">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                <svg className="w-10 h-10 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-2xl font-semibold text-gray-800">Submitted Successfully!</h3>
              <p className="text-gray-600 text-center">Your hospital intake form has been generated</p>
            </div>
          </div>
        </div>
      )}

      {/* Backend Panel */}
      {submittedPayload && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60] flex items-center justify-center p-4" onClick={() => setSubmittedPayload(null)}>
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md" onClick={(e) => e.stopPropagation()}>
                <div className="bg-slate-800 text-white px-4 py-3 rounded-t-2xl flex justify-between items-center">
                    <div>
                        <h3 className="font-bold">Hospital Backend Receives</h3>
                        <p className="text-slate-400 text-xs">Original Korean schema</p>
                    </div>
                    <button
                        type="button"
                        onClick={() => {
                            if (pdfUrl) {
                                URL.revokeObjectURL(pdfUrl);
                                setPdfUrl(null);
                            }
                            setSubmittedPayload(null);
                        }}
                        className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20"
                    >
                        ✕
                    </button>
                </div>
                <div className="p-4">
                    {/* PDF Banner - Clickable */}
                    <div
                        onClick={() => pdfUrl && window.open(pdfUrl, '_blank')}
                        className="mb-3 p-4 bg-gradient-to-r from-teal-50 to-emerald-50 border-2 border-teal-300 rounded-xl cursor-pointer hover:border-teal-400 hover:shadow-lg transition-all duration-200"
                    >
                        <div className="flex items-center gap-3">
                            <div className="w-12 h-12 bg-teal-500 rounded-full flex items-center justify-center text-2xl">
                                📄
                            </div>
                            <div className="flex-1">
                                <h4 className="font-bold text-teal-900">View PDF (진료신청서)</h4>
                                <p className="text-xs text-teal-700">Click to open Korean hospital intake form</p>
                            </div>
                            <svg className="w-5 h-5 text-teal-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                            </svg>
                        </div>
                    </div>

                    <div className="bg-gradient-to-br from-slate-50 to-teal-50 rounded-xl p-6 border border-teal-200">
                        <h4 className="font-bold text-gray-800 mb-4">How It Works</h4>
                        <div className="space-y-3 text-sm text-gray-700 leading-relaxed">
                            <p>
                                <span className="font-semibold text-teal-700">1. Browser Plugin Translates</span><br/>
                                The HospitalGaja plugin displays the form in your language (English, Japanese, Chinese, etc.) with helpful tooltips explaining Korean-specific fields.
                            </p>
                            <p>
                                <span className="font-semibold text-teal-700">2. User Fills in Native Language</span><br/>
                                You enter your information in your comfortable language. The plugin helps you understand what each field means (like 외국인등록번호).
                            </p>
                            <p>
                                <span className="font-semibold text-teal-700">3. AI Translates to Korean</span><br/>
                                Behind the scenes, ChatGPT translates your symptom descriptions and address into natural Korean text.
                            </p>
                            <p>
                                <span className="font-semibold text-teal-700">4. Korean Data Submitted</span><br/>
                                The hospital receives data in their original Korean schema format - no backend changes needed! The hospital system works exactly as before.
                            </p>
                        </div>
                    </div>
                    <div className="mt-3 space-y-2 text-xs">
                        <div className="flex items-center gap-2 p-2 bg-emerald-50 rounded-lg text-emerald-700">✅ Korean schema preserved</div>
                        <div className="flex items-center gap-2 p-2 bg-blue-50 rounded-lg text-blue-700">🔒 No data stored by plugin</div>
                        <div className="flex items-center gap-2 p-2 bg-purple-50 rounded-lg text-purple-700">🏥 Zero backend changes required</div>
                    </div>
                </div>
            </div>
        </div>
      )}
    </div>
  );
};

export default HospitalGajaDemo;
