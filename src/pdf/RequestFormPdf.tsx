"use client";

import React from 'react';
import { Document, Page, Text, View, StyleSheet, Font } from '@react-pdf/renderer';

// Register Korean fonts
let fontsRegistered = false;

export async function registerKoreanFont() {
  if (fontsRegistered) return;
  
  Font.register({
    family: 'NotoSansKR',
    fonts: [
      { 
        src: `${window.location.origin}/fonts/NotoSansKR-Regular.ttf`, 
        fontWeight: 'normal' 
      },
      { 
        src: `${window.location.origin}/fonts/NotoSansKR-Bold.ttf`, 
        fontWeight: 'bold' 
      },
    ],
  });
  
  fontsRegistered = true;
}

const styles = StyleSheet.create({
  page: {
    padding: 40,
    fontSize: 10,
    backgroundColor: '#ffffff',
    fontFamily: 'NotoSansKR',
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    fontFamily: 'NotoSansKR',
    textAlign: 'center',
    marginBottom: 20,
  },
  table: {
    width: '100%',
    border: '1px solid #000',
  },
  tableRow: {
    flexDirection: 'row',
    borderBottom: '1px solid #000',
  },
  tableRowLast: {
    flexDirection: 'row',
  },
  tableCell: {
    padding: 8,
    borderRight: '1px solid #000',
    fontSize: 9,
  },
  tableCellLast: {
    padding: 8,
    fontSize: 9,
  },
  tableCellHeader: {
    padding: 8,
    backgroundColor: '#f0f0f0',
    fontWeight: 'bold',
    borderRight: '1px solid #000',
    fontSize: 9,
    width: '30%',
  },
  tableCellHeaderLast: {
    padding: 8,
    backgroundColor: '#f0f0f0',
    fontWeight: 'bold',
    fontSize: 9,
    width: '30%',
  },
  tableCellValue: {
    padding: 8,
    fontSize: 9,
    flex: 1,
  },
  dateLine: {
    marginTop: 30,
    marginBottom: 20,
    textAlign: 'center',
    fontSize: 11,
  },
  signatureSection: {
    marginTop: 30,
    textAlign: 'center',
    fontSize: 10,
  },
  signatureText: {
    marginBottom: 5,
  },
  hospitalFooter: {
    marginTop: 40,
    textAlign: 'center',
    fontSize: 12,
    fontWeight: 'bold',
  },
  noteText: {
    marginTop: 15,
    fontSize: 8,
    color: '#666',
    textAlign: 'left',
  },
  headerRow: {
    flexDirection: 'row',
    borderBottom: '1px solid #000',
    backgroundColor: '#e8e8e8',
  },
  wideCell: {
    flex: 1,
  },
  narrowCell: {
    width: '25%',
  },
});

interface RequestFormData {
  name: string;
  dob: string;
  phone: string;
  arc: string;
  insurance_type: string;
  address: string;
  symptom: string;
}

interface RequestFormPdfProps {
  data: RequestFormData;
  date?: {
    year: string;
    month: string;
    day: string;
  };
}

export const RequestFormPdf: React.FC<RequestFormPdfProps> = ({ data, date }) => {
  const today = date || {
    year: String(new Date().getFullYear()),
    month: String(new Date().getMonth() + 1),
    day: String(new Date().getDate()),
  };

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        {/* Title */}
        <Text style={styles.title}>진료 및 선택진료 신청서 (외래환자용)</Text>

        {/* Main Table */}
        <View style={styles.table}>
          {/* Row 1: Registration Number */}
          <View style={styles.tableRow}>
            <View style={[styles.tableCellHeader, styles.narrowCell]}>
              <Text>등록번호</Text>
            </View>
            <View style={[styles.tableCellValue, styles.wideCell]}>
              <Text>{''}</Text>
            </View>
            <View style={[styles.tableCellHeader, styles.narrowCell]}>
              <Text>작성일자</Text>
            </View>
            <View style={[styles.tableCellValue, styles.narrowCell]}>
              <Text>{today.year}년 {today.month}월 {today.day}일</Text>
            </View>
          </View>

          {/* Row 2: Patient Name & ID Number */}
          <View style={styles.tableRow}>
            <View style={[styles.tableCellHeader, styles.narrowCell]}>
              <Text>환자성명</Text>
            </View>
            <View style={[styles.tableCellValue, styles.narrowCell]}>
              <Text>{data.name || ''}</Text>
            </View>
            <View style={[styles.tableCellHeader, styles.narrowCell]}>
              <Text>주민/외국인등록번호</Text>
            </View>
            <View style={[styles.tableCellValue, styles.wideCell]}>
              <Text>{data.arc || ''}</Text>
            </View>
          </View>

          {/* Row 3: Address */}
          <View style={styles.tableRow}>
            <View style={[styles.tableCellHeader, styles.narrowCell]}>
              <Text>주소</Text>
            </View>
            <View style={[styles.tableCellValue, { flex: 1 }]}>
              <Text>{data.address || ''}</Text>
            </View>
          </View>

          {/* Row 4: Phone Numbers */}
          <View style={styles.tableRow}>
            <View style={[styles.tableCellHeader, styles.narrowCell]}>
              <Text>전화</Text>
            </View>
            <View style={[styles.tableCellValue, styles.narrowCell]}>
              <Text>{data.phone || ''}</Text>
            </View>
            <View style={[styles.tableCellHeader, styles.narrowCell]}>
              <Text>휴대폰</Text>
            </View>
            <View style={[styles.tableCellValue, styles.wideCell]}>
              <Text>{data.phone || ''}</Text>
            </View>
          </View>

          {/* Row 5: Email */}
          <View style={styles.tableRow}>
            <View style={[styles.tableCellHeader, styles.narrowCell]}>
              <Text>이메일</Text>
            </View>
            <View style={[styles.tableCellValue, { flex: 1 }]}>
              <Text>{''}</Text>
            </View>
          </View>

          {/* Row 6: Department & Doctor */}
          <View style={styles.tableRow}>
            <View style={[styles.tableCellHeader, styles.narrowCell]}>
              <Text>진료과목</Text>
            </View>
            <View style={[styles.tableCellValue, styles.wideCell]}>
              <Text>{data.symptom || ''}</Text>
            </View>
            <View style={[styles.tableCellHeader, styles.narrowCell]}>
              <Text>선택진료의사</Text>
            </View>
            <View style={[styles.tableCellValue, styles.narrowCell]}>
              <Text>{''}</Text>
            </View>
          </View>

          {/* Row 7: Insurance Type */}
          <View style={styles.tableRowLast}>
            <View style={[styles.tableCellHeader, styles.narrowCell]}>
              <Text>보험구분</Text>
            </View>
            <View style={[styles.tableCellValue, { flex: 1 }]}>
              <Text>{data.insurance_type || ''}</Text>
            </View>
          </View>
        </View>

        {/* Note */}
        <View style={styles.noteText}>
          <Text>
            외국인 제002조의 및 선택진료에 관한 규칙 제002조의 규정에 의하여 위와 같이 선택진료를 신청합니다.
          </Text>
        </View>

        {/* Date Line */}
        <View style={styles.dateLine}>
          <Text>20{today.year.slice(-2)}년 {today.month}월 {today.day}일</Text>
        </View>

        {/* Signature Section */}
        <View style={styles.signatureSection}>
          <Text style={styles.signatureText}>신청인: {data.name} (서명 또는 날인)</Text>
          <Text>(환자와의 관계: )</Text>
        </View>

        {/* Hospital Name */}
        <View style={styles.hospitalFooter}>
          <Text>○○병원장 귀하</Text>
        </View>
      </Page>
    </Document>
  );
};
