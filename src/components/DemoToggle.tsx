"use client";

import { useState, useEffect } from "react";

type Mode = "before" | "after";

export default function DemoToggle() {
  const [mode, setMode] = useState<Mode>("before");
  const [language, setLanguage] = useState<string>("en");

  // Dispatch mode change event for Navbar
  useEffect(() => {
    const event = new CustomEvent("modeChange", { detail: { mode } });
    window.dispatchEvent(event);
  }, [mode]);

  return (
    <div className="space-y-6">
      {/* Toggle Controls */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <h2 className="text-2xl font-bold text-gray-900">
            Hospital Registration Form Demo
          </h2>
          
          <div className="flex items-center gap-4">
            <span className="text-sm font-medium text-gray-600">View Mode:</span>
            <div className="flex bg-gray-100 rounded-lg p-1">
              <button
                onClick={() => setMode("before")}
                className={`px-6 py-2 rounded-md font-medium transition-all ${
                  mode === "before"
                    ? "bg-white text-indigo-600 shadow-sm"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                Before
              </button>
              <button
                onClick={() => setMode("after")}
                className={`px-6 py-2 rounded-md font-medium transition-all ${
                  mode === "after"
                    ? "bg-white text-indigo-600 shadow-sm"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                After
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Demo Forms */}
      {mode === "before" ? (
        <BeforeForm />
      ) : (
        <AfterForm language={language} setLanguage={setLanguage} />
      )}
    </div>
  );
}

// BEFORE: Traditional Korean-only form
function BeforeForm() {
  return (
    <div className="bg-white rounded-lg shadow-md p-8">
      <h3 className="text-xl font-bold text-gray-900 mb-6">환자 등록 양식</h3>
      <p className="text-sm text-red-600 mb-6">
        ⚠️ Foreigners struggle with Korean-only forms
      </p>
      
      <form className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            이름 *
          </label>
          <input
            type="text"
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            placeholder="홍길동"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            주민등록번호 *
          </label>
          <input
            type="text"
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            placeholder="XXXXXX-XXXXXXX"
          />
          <p className="text-xs text-gray-500 mt-1">
            외국인등록번호도 가능합니다
          </p>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            연락처 *
          </label>
          <input
            type="tel"
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            placeholder="010-1234-5678"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            주소
          </label>
          <input
            type="text"
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            placeholder="서울특별시 강남구..."
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            방문 목적 *
          </label>
          <select className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-transparent">
            <option>선택하세요</option>
            <option>초진</option>
            <option>재진</option>
            <option>건강검진</option>
            <option>응급</option>
          </select>
        </div>

        <button
          type="submit"
          className="w-full bg-indigo-600 text-white py-3 rounded-md font-medium hover:bg-indigo-700 transition-colors"
        >
          등록하기
        </button>
      </form>
    </div>
  );
}

// AFTER: HospitalGaja plugin enabled
function AfterForm({ language, setLanguage }: { language: string; setLanguage: (lang: string) => void }) {
  const translations = {
    ko: {
      title: "환자 등록 양식",
      name: "이름",
      nameHelp: "한글 또는 영문으로 입력하세요",
      rrn: "주민등록번호",
      rrnHelp: "외국인등록번호도 가능합니다",
      phone: "연락처",
      phoneHelp: "010-1234-5678 형식",
      address: "주소",
      purpose: "방문 목적",
      submit: "등록하기",
    },
    en: {
      title: "Patient Registration Form",
      name: "Name",
      nameHelp: "Enter in Korean or English",
      rrn: "Resident Registration Number",
      rrnHelp: "Foreigner Registration Number accepted (ARC number)",
      phone: "Phone Number",
      phoneHelp: "Format: 010-1234-5678",
      address: "Address",
      purpose: "Visit Purpose",
      submit: "Register",
    },
    zh: {
      title: "患者登记表",
      name: "姓名",
      nameHelp: "请用韩文或英文输入",
      rrn: "居民登记号码",
      rrnHelp: "可使用外国人登记号码（ARC）",
      phone: "电话号码",
      phoneHelp: "格式：010-1234-5678",
      address: "地址",
      purpose: "就诊目的",
      submit: "注册",
    },
  };

  const t = translations[language as keyof typeof translations] || translations.en;

  return (
    <div className="bg-white rounded-lg shadow-md p-8 border-2 border-green-200">
      {/* Language Selector - HospitalGaja Plugin Feature */}
      <div className="mb-6 p-4 bg-green-50 rounded-lg border border-green-200">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <span className="text-sm font-medium text-green-800">
            🌐 Select Your Language:
          </span>
          <div className="flex gap-2">
            <button
              onClick={() => setLanguage("ko")}
              className={`px-4 py-2 rounded-md font-medium transition-all ${
                language === "ko"
                  ? "bg-green-600 text-white shadow-md"
                  : "bg-white text-gray-700 hover:bg-gray-100 border border-gray-300"
              }`}
            >
              한국어
            </button>
            <button
              onClick={() => setLanguage("en")}
              className={`px-4 py-2 rounded-md font-medium transition-all ${
                language === "en"
                  ? "bg-green-600 text-white shadow-md"
                  : "bg-white text-gray-700 hover:bg-gray-100 border border-gray-300"
              }`}
            >
              English
            </button>
            <button
              onClick={() => setLanguage("zh")}
              className={`px-4 py-2 rounded-md font-medium transition-all ${
                language === "zh"
                  ? "bg-green-600 text-white shadow-md"
                  : "bg-white text-gray-700 hover:bg-gray-100 border border-gray-300"
              }`}
            >
              中文
            </button>
          </div>
        </div>
      </div>

      <h3 className="text-xl font-bold text-gray-900 mb-6">{t.title}</h3>
      
      <form className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {t.name} *
          </label>
          <input
            type="text"
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
            placeholder={language === "ko" ? "홍길동" : "John Doe"}
          />
          <p className="text-xs text-green-600 mt-1 flex items-start gap-1">
            <span>💡</span>
            <span>{t.nameHelp}</span>
          </p>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {t.rrn} *
          </label>
          <input
            type="text"
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
            placeholder="XXXXXX-XXXXXXX"
          />
          <p className="text-xs text-green-600 mt-1 flex items-start gap-1">
            <span>💡</span>
            <span>{t.rrnHelp}</span>
          </p>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {t.phone} *
          </label>
          <input
            type="tel"
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
            placeholder="010-1234-5678"
          />
          <p className="text-xs text-green-600 mt-1 flex items-start gap-1">
            <span>💡</span>
            <span>{t.phoneHelp}</span>
          </p>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {t.address}
          </label>
          <input
            type="text"
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
            placeholder={language === "ko" ? "서울특별시 강남구..." : "Seoul, Gangnam-gu..."}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {t.purpose} *
          </label>
          <select className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent">
            <option>{language === "ko" ? "선택하세요" : "Select..."}</option>
            <option>{language === "ko" ? "초진" : language === "zh" ? "初诊" : "First Visit"}</option>
            <option>{language === "ko" ? "재진" : language === "zh" ? "复诊" : "Follow-up Visit"}</option>
            <option>{language === "ko" ? "건강검진" : language === "zh" ? "健康检查" : "Health Checkup"}</option>
            <option>{language === "ko" ? "응급" : language === "zh" ? "急诊" : "Emergency"}</option>
          </select>
        </div>

        <button
          type="submit"
          className="w-full bg-green-600 text-white py-3 rounded-md font-medium hover:bg-green-700 transition-colors shadow-md"
        >
          {t.submit}
        </button>
      </form>

      {/* Plugin Note */}
      <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
        <p className="text-sm text-blue-800">
          <strong>🔒 Privacy Note:</strong> Form still submits to hospital's original Korean schema. 
          No data stored by HospitalGaja plugin.
        </p>
      </div>
    </div>
  );
}
