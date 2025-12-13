// i18n translations and tooltip help text for HospitalGaja plugin

export type Language = 'ko' | 'en' | 'vi' | 'ru' | 'uz';

export interface FieldLabels {
  name: string;
  dob: string;
  phone: string;
  arc: string;
  insurance_type: string;
  address: string;
  symptom: string;
  submit: string;
}

export interface TooltipTexts {
  arc: string;
  insurance_type: string;
  dob: string;
}

export interface Placeholders {
  name: string;
  dob: string;
  phone: string;
  arc: string;
  address: string;
  symptom: string;
}

export interface LanguageData {
  title: string;
  subtitle: string;
  name: string;
  dob: string;
  phone: string;
  arc: string;
  address: string;
  insurance_type: string;
  symptom: string;
  cancel: string;
  submit: string;
  labels: FieldLabels;
  tooltips: TooltipTexts;
  placeholders: Placeholders;
  insuranceOptions: string[];
  selectOption: string;
}

export const translations: Record<Language, LanguageData> = {
  ko: {
    title: '환자 등록',
    subtitle: '접수용 • Patient Registration',
    name: '이름',
    dob: '생년월일',
    phone: '연락처',
    arc: '외국인등록번호',
    address: '주소',
    insurance_type: '보험구분',
    symptom: '증상',
    cancel: '취소',
    submit: '접수하기',
    labels: {
      name: '이름',
      dob: '생년월일',
      phone: '연락처',
      arc: '외국인등록번호',
      insurance_type: '보험구분',
      address: '주소',
      symptom: '증상',
      submit: '접수하기',
    },
    tooltips: {
      arc: '외국인등록증(ARC) 뒷면의 13자리 숫자입니다. 형식: 000000-0000000',
      insurance_type: '보험 유형을 선택하세요. 직장을 통해 한국 국민건강보험이 있는 경우 첫 번째 옵션을 선택하세요.',
      dob: '생년월일을 YYYY-MM-DD 형식으로 입력하세요 (예: 1995-03-15)',
    },
    placeholders: {
      name: '홍길동',
      dob: 'YYYY-MM-DD',
      phone: '010-0000-0000',
      arc: '000000-0000000',
      address: '서울시 강남구...',
      symptom: '증상을 입력해주세요',
    },
    insuranceOptions: [
      '국민건강보험',
      '의료급여',
      '자동차보험',
      '산재보험',
      '미가입(자비)',
    ],
    selectOption: '선택하세요',
  },
  en: {
    title: 'Patient Registration',
    subtitle: 'Hospital Intake Form',
    name: 'Full Name',
    dob: 'Date of Birth',
    phone: 'Phone Number',
    arc: 'Alien Registration Number',
    address: 'Address',
    insurance_type: 'Insurance Type',
    symptom: 'Symptoms / Reason for Visit',
    cancel: 'Cancel',
    submit: 'Submit Registration',
    labels: {
      name: 'Full Name',
      dob: 'Date of Birth',
      phone: 'Phone Number',
      arc: 'Alien Registration Number',
      insurance_type: 'Insurance Type',
      address: 'Address',
      symptom: 'Symptoms / Reason for Visit',
      submit: 'Submit Registration',
    },
    tooltips: {
      arc: 'Your 13-digit Alien Registration Card (ARC) number. Found on the back of your ARC card. Format: 000000-0000000',
      insurance_type: 'Select your insurance type. If you have Korean National Health Insurance through your employer, select the first option. If unsure, select "Self-Pay".',
      dob: 'Enter your birth date in YYYY-MM-DD format (e.g., 1995-03-15)',
    },
    placeholders: {
      name: 'John Smith',
      dob: 'YYYY-MM-DD',
      phone: '010-0000-0000',
      arc: '000000-0000000',
      address: 'Gangnam-gu, Seoul...',
      symptom: 'Describe your symptoms',
    },
    insuranceOptions: [
      'National Health Insurance',
      'Medical Aid',
      'Auto Insurance',
      'Industrial Accident Insurance',
      'Self-Pay (No Insurance)',
    ],
    selectOption: 'Select an option',
  },
  vi: {
    title: 'Đăng Ký Bệnh Nhân',
    subtitle: 'Phiếu Đăng Ký Bệnh Viện',
    name: 'Họ và Tên',
    dob: 'Ngày Sinh',
    phone: 'Số Điện Thoại',
    arc: 'Số Đăng Ký Người Nước Ngoài',
    address: 'Địa Chỉ',
    insurance_type: 'Loại Bảo Hiểm',
    symptom: 'Triệu Chứng / Lý Do Khám',
    cancel: 'Hủy',
    submit: 'Gửi Đăng Ký',
    labels: {
      name: 'Họ và Tên',
      dob: 'Ngày Sinh',
      phone: 'Số Điện Thoại',
      arc: 'Số Đăng Ký Người Nước Ngoài',
      insurance_type: 'Loại Bảo Hiểm',
      address: 'Địa Chỉ',
      symptom: 'Triệu Chứng / Lý Do Khám',
      submit: 'Gửi Đăng Ký',
    },
    tooltips: {
      arc: 'Số thẻ đăng ký người nước ngoài 13 chữ số (ARC). Tìm ở mặt sau thẻ ARC. Định dạng: 000000-0000000',
      insurance_type: 'Chọn loại bảo hiểm. Nếu có BHYT Hàn Quốc qua công ty, chọn mục đầu tiên. Nếu không chắc, chọn "Tự Trả".',
      dob: 'Nhập ngày sinh theo định dạng YYYY-MM-DD (ví dụ: 1995-03-15)',
    },
    placeholders: {
      name: 'Nguyễn Văn A',
      dob: 'YYYY-MM-DD',
      phone: '010-0000-0000',
      arc: '000000-0000000',
      address: 'Gangnam-gu, Seoul...',
      symptom: 'Mô tả triệu chứng của bạn',
    },
    insuranceOptions: [
      'Bảo Hiểm Y Tế Quốc Gia',
      'Hỗ Trợ Y Tế',
      'Bảo Hiểm Xe',
      'Tai Nạn Lao Động',
      'Tự Trả (Không BH)',
    ],
    selectOption: 'Chọn một tùy chọn',
  },
  ru: {
    title: 'Регистрация Пациента',
    subtitle: 'Форма регистрации в больнице',
    name: 'Полное имя',
    dob: 'Дата Рождения',
    phone: 'Номер Телефона',
    arc: 'Номер Регистрации Иностранца',
    address: 'Адрес',
    insurance_type: 'Тип Страховки',
    symptom: 'Симптомы / Причина Посещения',
    cancel: 'Отмена',
    submit: 'Отправить Регистрацию',
    labels: {
      name: 'ФИО',
      dob: 'Дата Рождения',
      phone: 'Телефон',
      arc: 'Регистрационный Номер Иностранца',
      insurance_type: 'Тип Страховки',
      address: 'Адрес',
      symptom: 'Симптомы / Причина Визита',
      submit: 'Отправить Регистрацию',
    },
    tooltips: {
      arc: '13-значный номер карты регистрации иностранца (ARC). Находится на обратной стороне карты. Формат: 000000-0000000',
      insurance_type: 'Выберите тип страховки. Если есть корейская медстраховка через работодателя, выберите первый вариант. Если не уверены - "Самооплата".',
      dob: 'Введите дату рождения в формате ГГГГ-ММ-ДД (например, 1995-03-15)',
    },
    placeholders: {
      name: 'Иван Иванов',
      dob: 'YYYY-MM-DD',
      phone: '010-0000-0000',
      arc: '000000-0000000',
      address: 'Gangnam-gu, Seoul...',
      symptom: 'Опишите ваши симптомы',
    },
    insuranceOptions: [
      'Нац. Медстрахование',
      'Медпомощь',
      'Автострахование',
      'Произв. Травма',
      'Самооплата',
    ],
    selectOption: 'Выберите вариант',
  },
  uz: {
    title: 'Bemor Ro‘yxatdan O‘tish',
    subtitle: 'Shifoxona Qabul Shakli',
    name: 'To‘liq Ism',
    dob: 'Tug‘ilgan Sana',
    phone: 'Telefon Raqami',
    arc: 'Chet Ellik Ro‘yxatdan O‘tish Raqami',
    address: 'Manzil',
    insurance_type: 'Sug‘urta Turi',
    symptom: 'Simptomlar / Tashrif Sababi',
    cancel: 'Bekor Qilish',
    submit: 'Ro‘yxatdan O‘tish',
    labels: {
      name: 'To\'liq Ism',
      dob: 'Tug\'ilgan Sana',
      phone: 'Telefon Raqami',
      arc: 'Chet El Fuqarosi Ro\'yxat Raqami',
      insurance_type: 'Sug\'urta Turi',
      address: 'Manzil',
      symptom: 'Alomatlar / Tashrif Sababi',
      submit: 'Ro\'yxatdan O\'tish',
    },
    tooltips: {
      arc: '13 raqamli Chet El Fuqarosi Ro\'yxat Kartasi (ARC) raqami. ARC kartangizning orqa tomonida joylashgan. Format: 000000-0000000',
      insurance_type: 'Sug\'urta turini tanlang. Agar ish beruvchingiz orqali Koreya Milliy Tibbiy Sug\'urtasi bo\'lsa, birinchi variantni tanlang. Agar ishonchingiz komil bo\'lmasa - "O\'zim to\'layman".',
      dob: 'Tug\'ilgan sanangizni YYYY-MM-DD formatida kiriting (masalan: 1995-03-15)',
    },
    placeholders: {
      name: 'Akmal Akbarov',
      dob: 'YYYY-MM-DD',
      phone: '010-0000-0000',
      arc: '000000-0000000',
      address: 'Gangnam-gu, Seoul...',
      symptom: 'Alomatlaringizni tasvirlang',
    },
    insuranceOptions: [
      'Milliy Tibbiy Sug\'urta',
      'Tibbiy Yordam',
      'Avto Sug\'urta',
      'Ishlab Chiqarish Jarohati',
      'O\'zim To\'layman (Sug\'urtasiz)',
    ],
    selectOption: 'Variantni tanlang',
  },
};

export const languageNames: Record<Language, string> = {
  ko: '한국어',
  en: 'English',
  vi: 'Tiếng Việt',
  ru: 'Русский',
  uz: 'O\'zbek',
};

export const languageFlags: Record<Language, string> = {
  ko: '🇰🇷',
  en: '🇺🇸',
  vi: '🇻🇳',
  ru: '🇷🇺',
  uz: '🇺🇿',
};

// Korean keys for backend payload (what hospital receives)
export const koreanKeys = {
  name: '이름',
  dob: '생년월일',
  phone: '연락처',
  arc: '외국인등록번호',
  insurance_type: '보험구분',
  address: '주소',
  symptom: '증상',
};
