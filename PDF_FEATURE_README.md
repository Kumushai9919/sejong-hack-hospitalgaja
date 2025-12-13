# PDF Generation Feature

## Overview
The HospitalGaja demo now includes automatic PDF generation that creates an official Korean hospital intake form when the user submits the "After" form.

## Implementation Details

### Files Added/Modified

1. **`/src/pdf/RequestFormPdf.tsx`**
   - React PDF component that generates a Korean hospital form
   - Styled to match official medical documents
   - Includes all form fields with Korean labels
   - Uses Noto Sans KR font for proper Korean rendering

2. **`/src/utils/dateUtils.ts`**
   - `formatDateYYYYMMDD()` - Returns date as YYYYMMDD string for filename
   - `formatDateKorean()` - Returns date parts for Korean format display

3. **`/public/fonts/NotoSansKR-Regular.ttf`**
   - Korean font file downloaded from Google Fonts
   - Required for proper Korean text rendering in PDF

4. **`/src/components/HospitalGajaDemo.tsx`** (Modified)
   - Updated `handleSubmit` to be async and wrapped with `useCallback`
   - Added PDF generation logic after form submission
   - Downloads PDF automatically with filename: `진료신청서_<name>_<YYYYMMDD>.pdf`

### Dependencies Installed
```bash
npm install @react-pdf/renderer
```

## How It Works

1. **User fills out the form** in the "After" view (with HospitalGaja plugin active)
2. **User clicks Submit** button
3. **System generates two outputs:**
   - Modal showing Korean backend payload (existing feature)
   - PDF document download (new feature)
4. **PDF filename format:** `진료신청서_<patient_name>_20251213.pdf`

## PDF Structure

The generated PDF follows Korean hospital form standards:

```
진료 및 선택진료 신청서 (외래환자용)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
┌──────────┬──────────┬──────────┬──────────┐
│ 등록번호   │          │ 작성일자  │ 2025년... │
├──────────┼──────────┼──────────┼──────────┤
│ 환자성명   │ John     │ 주민/외국인 │ 950315-... │
├──────────┴──────────┴──────────┴──────────┤
│ 주소: Gangnam-gu, Seoul                     │
├──────────┬──────────┬──────────┬──────────┤
│ 전화      │ 010-...  │ 휴대폰    │ 010-...  │
├──────────┴──────────────────────┴──────────┤
│ 이메일:                                      │
├──────────┬──────────┬──────────┬──────────┤
│ 진료과목   │ Headache │ 선택진료의사 │         │
├──────────┼──────────┴──────────┴──────────┤
│ 보험구분   │ 국민건강보험                     │
└──────────┴──────────────────────────────────┘

외국인 제002조의 및 선택진료에 관한 규칙...

                20__년 __월 __일

        신청인: John (서명 또는 날인)
        (환자와의 관계:              )

             ○○병원장 귀하
```

## Testing

1. Navigate to http://localhost:3000/demo
2. Switch to "After" view (green button)
3. Fill out the form in any supported language
4. Click "Submit Registration" button
5. PDF should automatically download
6. Check your Downloads folder for the PDF file

## Troubleshooting

### Font Not Loading
If Korean text doesn't appear in the PDF:
- Verify `/public/fonts/NotoSansKR-Regular.ttf` exists
- Check browser console for font loading errors
- Try re-downloading the font from Google Fonts

### PDF Not Downloading
- Check browser's download settings
- Check console for errors
- Ensure form has at least a name filled in

## Future Enhancements

Possible improvements:
- Add email field to form
- Allow user to choose department/doctor
- Generate PDF preview before download
- Support multiple PDF templates (different hospitals)
- Add QR code with patient ID
