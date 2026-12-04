import type { Metadata } from 'next';
import Link from 'next/link';
import styles from '../legal.module.css';
import { COMPANY, mailHref, telHref } from '../../lib/company';

export const metadata: Metadata = {
  title: 'Foydalanish shartlari — Maktabjon',
  description: `Maktabjon ilovasi va saytidan foydalanish shartlari. Terms of Service. ${COMPANY.legalName}.`,
};

const mail = <a href={mailHref}>{COMPANY.email}</a>;
const tel = <a href={telHref}>{COMPANY.phone}</a>;
const privacy = <a href="/privacy">www.maktabjon.app/privacy</a>;

export default function TermsPage() {
  return (
    <main className={styles.page}>
      <Link href="/" className={styles.home}>
        <img src="/logo.png" alt="" />
        Maktabjon
      </Link>
      <nav className={styles.langs} aria-label="Til">
        <a href="#uz">O‘zbekcha</a>
        <a href="#ru">Русский</a>
        <a href="#en">English</a>
      </nav>

      <section id="uz" className={styles.block} lang="uz">
        <h1>Foydalanish shartlari</h1>
        <p className={styles.updated}>So‘nggi yangilanish: 2026-yil 4-dekabr</p>
        <p>
          Ushbu shartlar Maktabjon mobil ilovasi va www.maktabjon.app saytidan (birgalikda — «Xizmat») foydalanishni tartibga soladi.
          Xizmat egasi va operatori — <b>{COMPANY.legalName}</b> (STIR: {COMPANY.tin}, manzil: {COMPANY.addressUz}). Xizmatdan
          foydalanib, siz ushbu shartlarga rozilik bildirasiz.
        </p>

        <h2>1. Xizmat nima</h2>
        <p>
          Maktabjon — ota-onalar uchun farzand qurilmasini nazorat qilish (joylashuv, ekran vaqti, ilova limitlari) va o‘quvchilar uchun
          ta’lim (video darslar, testlar, AI o‘qituvchi, kasbiy yo‘nalish, reyting) platformasi.
        </p>

        <h2>2. Hisob</h2>
        <ul>
          <li>Ro‘yxatdan o‘tish telefon raqami orqali amalga oshiriladi. Hisob ma’lumotlarining to‘g‘riligi va xavfsizligi uchun foydalanuvchi javobgar.</li>
          <li>18 yoshdan kichik o‘quvchi Xizmatdan ota-onasi (qonuniy vakili) ruxsati bilan foydalanadi; 13 yoshdan kichik bola — ota-ona ishtirokida.</li>
          <li>Hisobni istalgan vaqt ilovada yoki <a href="/delete-account">www.maktabjon.app/delete-account</a> orqali o‘chirish mumkin.</li>
        </ul>

        <h2>3. Ota-ona nazoratidan foydalanish</h2>
        <p>
          Nazorat funksiyalari faqat ota-ona (qonuniy vakil) o‘z voyaga yetmagan farzandi qurilmasida, uning xabardorligida ishlatishi uchun
          mo‘ljallangan. Boshqa shaxslarni (turmush o‘rtog‘i, xodim va boshqalar) ularning roziligisiz kuzatish taqiqlanadi va bunday
          holatda hisob bloklanadi.
        </p>

        <h2>4. Obuna va to‘lov</h2>
        <ul>
          <li>Asosiy funksiyalar bepul. Premium obuna oylik yoki yillik bo‘lib, narxi ilovada va saytda ko‘rsatiladi.</li>
          <li>Obuna App Store yoki Google Play orqali sotib olinsa, to‘lov, avtomatik yangilanish, bekor qilish va pulni qaytarish shu do‘kon qoidalari bo‘yicha amalga oshiriladi. Obunani do‘kondagi hisob sozlamalarida bekor qilish mumkin.</li>
          <li>Bekor qilingan obuna joriy to‘langan davr oxirigacha ishlaydi.</li>
        </ul>

        <h2>5. Taqiqlangan harakatlar</h2>
        <ul>
          <li>Xizmatni qonunga zid maqsadda ishlatish, boshqa foydalanuvchilarga zarar yetkazish.</li>
          <li>Xizmatni buzishga, teskari muhandislikka yoki ruxsatsiz kirishga urinish.</li>
          <li>Kontentni ruxsatsiz nusxalash, sotish yoki tarqatish.</li>
        </ul>

        <h2>6. Kontent va intellektual mulk</h2>
        <p>
          Ilova, dizayn, video darslar, testlar va boshqa materiallar {COMPANY.legalName}ga tegishli yoki litsenziya asosida ishlatiladi.
          Ular faqat shaxsiy, notijorat o‘qish uchun beriladi. AI o‘qituvchi javoblari yordamchi xarakterga ega va xato bo‘lishi mumkin.
        </p>

        <h2>7. Shaxsiy ma’lumotlar</h2>
        <p>Ma’lumotlar qanday yig‘ilishi va ishlatilishi Maxfiylik siyosatida yozilgan: {privacy}.</p>

        <h2>8. Javobgarlikni cheklash</h2>
        <p>
          Xizmat «boricha» taqdim etiladi. Ota-ona nazorati farzand xavfsizligi uchun yordamchi vosita bo‘lib, ota-onaning bevosita
          e’tiborini almashtirmaydi. Qonun ruxsat bergan doirada kompaniya bilvosita zararlar uchun javobgar emas.
        </p>

        <h2>9. Shartlarning o‘zgarishi va amaldagi qonun</h2>
        <p>
          Shartlar o‘zgarsa, shu sahifa va yuqoridagi sana yangilanadi. Shartlar O‘zbekiston Respublikasi qonunchiligi asosida tartibga
          solinadi.
        </p>

        <h2>10. Aloqa</h2>
        <p>
          {COMPANY.legalName}, {COMPANY.addressUz}. Telefon: {tel}. Email: {mail}.
        </p>
      </section>

      <section id="ru" className={styles.block} lang="ru">
        <h1>Условия использования</h1>
        <p className={styles.updated}>Последнее обновление: 4 декабря 2026 г.</p>
        <p>
          Настоящие условия регулируют использование мобильного приложения Maktabjon и сайта www.maktabjon.app (вместе — «Сервис»).
          Владелец и оператор Сервиса — <b>{COMPANY.legalName}</b> (ИНН: {COMPANY.tin}, адрес: {COMPANY.addressUz}). Используя Сервис,
          вы соглашаетесь с этими условиями.
        </p>

        <h2>1. Что такое Сервис</h2>
        <p>
          Maktabjon — платформа родительского контроля устройства ребёнка (местоположение, экранное время, лимиты приложений) и обучения
          для школьников (видеоуроки, тесты, AI-учитель, профориентация, рейтинг).
        </p>

        <h2>2. Аккаунт</h2>
        <ul>
          <li>Регистрация выполняется по номеру телефона. Пользователь отвечает за достоверность и безопасность данных аккаунта.</li>
          <li>Ученик младше 18 лет пользуется Сервисом с разрешения родителя (законного представителя); ребёнок младше 13 лет — при участии родителя.</li>
          <li>Аккаунт можно удалить в любое время в приложении или на <a href="/delete-account">www.maktabjon.app/delete-account</a>.</li>
        </ul>

        <h2>3. Использование родительского контроля</h2>
        <p>
          Функции контроля предназначены только для родителя (законного представителя) на устройстве своего несовершеннолетнего ребёнка и
          с его ведома. Слежка за другими лицами (супругом, сотрудником и т. п.) без их согласия запрещена и ведёт к блокировке аккаунта.
        </p>

        <h2>4. Подписка и оплата</h2>
        <ul>
          <li>Основные функции бесплатны. Premium-подписка бывает месячной или годовой; цена указана в приложении и на сайте.</li>
          <li>При покупке через App Store или Google Play оплата, автопродление, отмена и возврат средств регулируются правилами магазина. Отменить подписку можно в настройках аккаунта магазина.</li>
          <li>Отменённая подписка действует до конца оплаченного периода.</li>
        </ul>

        <h2>5. Запрещённые действия</h2>
        <ul>
          <li>Использование Сервиса в незаконных целях и причинение вреда другим пользователям.</li>
          <li>Попытки взлома, обратной разработки или несанкционированного доступа.</li>
          <li>Копирование, продажа или распространение контента без разрешения.</li>
        </ul>

        <h2>6. Контент и интеллектуальная собственность</h2>
        <p>
          Приложение, дизайн, видеоуроки, тесты и другие материалы принадлежат {COMPANY.legalName} или используются по лицензии и
          предоставляются только для личного некоммерческого обучения. Ответы AI-учителя носят вспомогательный характер и могут содержать
          ошибки.
        </p>

        <h2>7. Персональные данные</h2>
        <p>Как собираются и используются данные, описано в Политике конфиденциальности: {privacy}.</p>

        <h2>8. Ограничение ответственности</h2>
        <p>
          Сервис предоставляется «как есть». Родительский контроль — вспомогательный инструмент и не заменяет внимание родителей. В
          пределах, допускаемых законом, компания не несёт ответственности за косвенные убытки.
        </p>

        <h2>9. Изменения и применимое право</h2>
        <p>
          При изменении условий обновляются эта страница и дата выше. Условия регулируются законодательством Республики Узбекистан.
        </p>

        <h2>10. Контакты</h2>
        <p>
          {COMPANY.legalName}, {COMPANY.addressUz}. Телефон: {tel}. Email: {mail}.
        </p>
      </section>

      <section id="en" className={styles.block} lang="en">
        <h1>Terms of Service</h1>
        <p className={styles.updated}>Last updated: December 4, 2026</p>
        <p>
          These Terms govern the use of the Maktabjon mobile app and the www.maktabjon.app website (together, the “Service”). The Service
          is owned and operated by <b>{COMPANY.legalName}</b> ({COMPANY.legalNameEn}), Taxpayer ID (STIR): {COMPANY.tin}, registered
          address: {COMPANY.addressEn}. By using the Service you agree to these Terms.
        </p>

        <h2>1. The Service</h2>
        <p>
          Maktabjon is a platform for parents to manage their child’s device (location, screen time, app limits) and for students to learn
          (video lessons, quizzes, an AI tutor, career guidance and leaderboards).
        </p>

        <h2>2. Accounts</h2>
        <ul>
          <li>You sign up with a phone number. You are responsible for keeping your account information accurate and secure.</li>
          <li>Students under 18 use the Service with permission of a parent or legal guardian; children under 13 only with a parent’s involvement.</li>
          <li>You can delete your account at any time in the app or at <a href="/delete-account">www.maktabjon.app/delete-account</a>.</li>
        </ul>

        <h2>3. Use of parental controls</h2>
        <p>
          Monitoring features may only be used by a parent or legal guardian on their own minor child’s device, with the child’s knowledge.
          Monitoring any other person (a spouse, an employee, etc.) without their consent is prohibited and results in account suspension.
        </p>

        <h2>4. Subscriptions and payments</h2>
        <ul>
          <li>Core features are free. Premium is offered as a monthly or yearly subscription; prices are shown in the app and on the website.</li>
          <li>If you buy through the App Store or Google Play, billing, auto-renewal, cancellation and refunds are governed by that store’s terms. You can cancel in your store account settings.</li>
          <li>A cancelled subscription stays active until the end of the paid period.</li>
        </ul>

        <h2>5. Prohibited conduct</h2>
        <ul>
          <li>Using the Service for unlawful purposes or to harm other users.</li>
          <li>Attempting to hack, reverse-engineer or gain unauthorized access to the Service.</li>
          <li>Copying, selling or distributing content without permission.</li>
        </ul>

        <h2>6. Content and intellectual property</h2>
        <p>
          The app, design, video lessons, quizzes and other materials are owned by or licensed to {COMPANY.legalNameEn} and are provided
          for personal, non-commercial learning only. AI tutor answers are for assistance and may contain mistakes.
        </p>

        <h2>7. Personal data</h2>
        <p>How we collect and use data is described in our Privacy Policy: {privacy}.</p>

        <h2>8. Limitation of liability</h2>
        <p>
          The Service is provided “as is”. Parental controls are a supporting tool and do not replace a parent’s direct attention. To the
          extent permitted by law, the company is not liable for indirect damages.
        </p>

        <h2>9. Changes and governing law</h2>
        <p>
          If these Terms change, this page and the date above will be updated. These Terms are governed by the laws of the Republic of
          Uzbekistan.
        </p>

        <h2>10. Contact</h2>
        <p>
          {COMPANY.legalName} ({COMPANY.legalNameEn}), {COMPANY.addressEn}. Phone: {tel}. Email: {mail}.
        </p>
      </section>

      <p className={styles.footer}>
        © 2026 {COMPANY.legalName} · <a href="https://www.maktabjon.app">www.maktabjon.app</a>
      </p>
    </main>
  );
}
