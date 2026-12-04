// Yuridik shaxs ma'lumotlari — footer, Terms, About va Privacy sahifalarida bir xil ko'rsatiladi
// (Apple sayt egasini shu nom orqali tekshiradi, D-U-N-S dagi nom bilan aynan bir xil bo'lishi kerak).
export const COMPANY = {
  legalName: 'MAKTABJON, MASULIYATI CHEKLANGAN JAMIYAT',
  legalNameEn: 'MAKTABJON LLC',
  brand: 'Maktabjon',
  director: 'Xurramov Lutfullo',
  directorEn: 'Lutfullo Xurramov',
  /** STIR (soliq to'lovchining identifikatsiya raqami) */
  tin: '313228854',
  addressUz: 'Toshkent viloyati, Zangiota tumani, Bog‘zor MFY, Namunali uylar ko‘chasi, 2-uy, 13-xonadon',
  addressEn: 'Apt. 13, House 2, Namunali Uylar Street, Bog‘zor MFY, Zangiota District, Tashkent Region, Uzbekistan',
  phone: '+998 77 732 10 70',
  email: 'info@maktabjon.app',
  site: 'www.maktabjon.app',
} as const;

export const telHref = `tel:${COMPANY.phone.replace(/[^+\d]/g, '')}`;
export const mailHref = `mailto:${COMPANY.email}`;
