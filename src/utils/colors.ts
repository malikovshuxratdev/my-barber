/**
 * App rang palitrasi — qayta dizayn (warm + gold accent).
 * Eski kalitlar saqlanib qoldi (appBlack, appGray, ...) shuning uchun
 * mavjud komponentalar buzilmaydi; faqat qiymatlar yangilandi va yangi
 * dizayn tokenlari qo'shildi.
 */
export const colors = {
  // --- Asosiy (eski kalitlar, yangi qiymatlar) ---
  appBlack: '#1C1D22', // asosiy qora / sarlavhalar / tugma foni
  appGray: '#C7CBD3', // disabled holat / chegaralar
  iconGray: '#8B919E', // ikonka va placeholder ranglari
  white: '#FFFFFF',
  appBackground: '#F6F4EF', // iliq och fon (avval sovuq kulrang edi)
  appGreen: '#2FB479', // muvaffaqiyat
  appRed: '#EF4D5A', // xatolik
  lightGray: '#ECE9E3', // ajratuvchi chiziqlar (iliq)

  // --- Yangi dizayn tokenlari ---
  primary: '#1C1D22', // asosiy harakat (tugmalar)
  accent: '#D9A441', // oltin urg'u (aktiv holat, tanlovlar)
  accentSoft: '#F7EBD2', // urg'uning yumshoq foni
  surface: '#FFFFFF', // kartalar foni
  surfaceMuted: '#F1EEE8', // ikkilamchi yuza
  textPrimary: '#1C1D22',
  textSecondary: '#6B7280',
  textMuted: '#9AA0AC',
  border: '#E7E3DB',
  shadow: 'rgba(28, 29, 34, 0.10)',
  overlay: 'rgba(20, 21, 23, 0.45)',
};

export type ColorsType = (typeof colors)[keyof typeof colors];
