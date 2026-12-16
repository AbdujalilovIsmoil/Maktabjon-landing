import type { Metadata } from 'next';
import Link from 'next/link';
import styles from '../legal.module.css';
import { COMPANY } from '../../lib/company';

export const metadata: Metadata = {
  title: 'Hisobni o‘chirish — Maktabjon',
  description: 'Maktabjon hisobingizni va ma’lumotlaringizni o‘chirish. Delete your Maktabjon account and data.',
};

const EMAIL = COMPANY.email;
const mailUz = `mailto:${EMAIL}?subject=${encodeURIComponent('Maktabjon hisobini o‘chirish')}&body=${encodeURIComponent('Telefon raqamim: +998\nRol: ota-ona / o‘quvchi')}`;
const mailRu = `mailto:${EMAIL}?subject=${encodeURIComponent('Удаление аккаунта Maktabjon')}&body=${encodeURIComponent('Мой номер телефона: +998\nРоль: родитель / ученик')}`;
const mailEn = `mailto:${EMAIL}?subject=${encodeURIComponent('Delete my Maktabjon account')}&body=${encodeURIComponent('My phone number: +998\nRole: parent / student')}`;

export default function DeleteAccountPage() {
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
        <h1>Maktabjon hisobini o‘chirish</h1>
        <p>Maktabjon ilovasidagi hisobingizni va u bilan bog‘liq ma’lumotlarni ikki yo‘l bilan o‘chirishingiz mumkin.</p>

        <h2>1-yo‘l: ilovaning o‘zida (darhol)</h2>
        <ol>
          <li><b>Ota-ona:</b> Profil → Hisobni o‘chirish.</li>
          <li><b>O‘quvchi:</b> Profil → Sozlamalar → Hisobni o‘chirish.</li>
          <li>“O‘chirish” tugmasini bosib tasdiqlang.</li>
        </ol>

        <h2>2-yo‘l: ilovasiz, email orqali</h2>
        <p>
          <a href={mailUz}>{EMAIL}</a> manziliga hisob ochilgan telefon raqamini ko‘rsatib yozing. Egalikni tekshirish uchun shu raqamga SMS kod
          yuborishimiz mumkin. So‘rov 30 kun ichida bajariladi. Ilovani qayta o‘rnatish shart emas.
        </p>

        <h2>Nimalar o‘chiriladi</h2>
        <ul>
          <li>Hisob: telefon raqami, ism, profil rasmi, bildirishnoma tokenlari va sessiyalar.</li>
          <li>O‘quv ma’lumotlari: dars va test natijalari, XP, yutuqlar, sertifikatlar, AI suhbatlari, o‘yin natijalari va do‘stlar ro‘yxati.</li>
          <li>Joylashuv tarixi, ilovalar ro‘yxati, ekran vaqti, limitlar va xavfsiz hududlar.</li>
          <li>Premium obunalari va to‘lovlar tarixi, yordam chati (xabar, rasm, video va ovozli xabarlar).</li>
          <li><b>Ota-ona</b> hisobi o‘chsa: barcha farzand profillari va ularning yuqoridagi ma’lumotlari.</li>
          <li><b>O‘quvchi</b> hisobi o‘chsa: uning farzand profili va ma’lumotlari. Ota-onaga xabar boradi.</li>
        </ul>

        <h2>Nimalar qolishi mumkin</h2>
        <ul>
          <li>Server jurnallari (IP manzil, vaqt): 30 kungacha.</li>
          <li>Xavfsizlik jurnalidagi hisob faoliyati yozuvlari: qonuniy zarurat bo‘lsa.</li>
          <li>Shifrlangan zaxira nusxalari: ular almashguncha, eng ko‘pi bilan 24 oy, faqat tizimni favqulodda tiklash uchun.</li>
        </ul>
        <p>Batafsil: <a href="/privacy#uz">Maxfiylik siyosati</a>.</p>
      </section>

      <section id="ru" className={styles.block} lang="ru">
        <h1>Удаление аккаунта Maktabjon</h1>
        <p>Удалить аккаунт в приложении Maktabjon и связанные с ним данные можно двумя способами.</p>

        <h2>Способ 1: в самом приложении (сразу)</h2>
        <ol>
          <li><b>Родитель:</b> Профиль → Удалить аккаунт.</li>
          <li><b>Ученик:</b> Профиль → Настройки → Удалить аккаунт.</li>
          <li>Подтвердите кнопкой «Удалить».</li>
        </ol>

        <h2>Способ 2: без приложения, по email</h2>
        <p>
          Напишите на <a href={mailRu}>{EMAIL}</a> и укажите номер телефона, на который открыт аккаунт. Для проверки мы можем отправить SMS-код на
          этот номер. Запрос выполняется в течение 30 дней. Переустанавливать приложение не нужно.
        </p>

        <h2>Что удаляется</h2>
        <ul>
          <li>Аккаунт: номер телефона, имя, фото профиля, токены уведомлений и сессии.</li>
          <li>Учебные данные: результаты уроков и тестов, XP, достижения, сертификаты, чаты с ИИ, результаты игр и список друзей.</li>
          <li>История местоположений, список приложений, экранное время, лимиты и безопасные зоны.</li>
          <li>История подписок Premium и платежей, чат поддержки (сообщения, фото, видео и голосовые).</li>
          <li>При удалении аккаунта <b>родителя</b>: все профили детей и их перечисленные данные.</li>
          <li>При удалении аккаунта <b>ученика</b>: его профиль ребёнка и данные. Родитель получит уведомление.</li>
        </ul>

        <h2>Что может остаться</h2>
        <ul>
          <li>Журналы сервера (IP-адрес, время): до 30 дней.</li>
          <li>Записи о действиях в журнале безопасности: если этого требует закон.</li>
          <li>Зашифрованные резервные копии: до их замены, не дольше 24 месяцев, только для аварийного восстановления.</li>
        </ul>
        <p>Подробнее: <a href="/privacy#ru">Политика конфиденциальности</a>.</p>
      </section>

      <section id="en" className={styles.block} lang="en">
        <h1>Delete your Maktabjon account</h1>
        <p>You can delete your Maktabjon app account and its associated data in two ways.</p>

        <h2>Option 1: in the app (immediately)</h2>
        <ol>
          <li><b>Parent:</b> Profile → Delete account.</li>
          <li><b>Student:</b> Profile → Settings → Delete account.</li>
          <li>Confirm with the “Delete” button.</li>
        </ol>

        <h2>Option 2: without the app, by email</h2>
        <p>
          Write to <a href={mailEn}>{EMAIL}</a> with the phone number of the account. We may send an SMS code to that number to confirm ownership.
          The request is completed within 30 days. You do not need to reinstall the app.
        </p>

        <h2>What is deleted</h2>
        <ul>
          <li>Account: phone number, name, profile photo, notification tokens and sessions.</li>
          <li>Learning data: lesson and test results, XP, achievements, certificates, AI chats, game results and friends list.</li>
          <li>Location history, app list, screen time, limits and safe zones.</li>
          <li>Premium subscription and payment history, support chat (messages, photos, videos and voice messages).</li>
          <li>If a <b>parent</b> account is deleted: all child profiles and their data listed above.</li>
          <li>If a <b>student</b> account is deleted: that child profile and its data. The parent is notified.</li>
        </ul>

        <h2>What may be kept</h2>
        <ul>
          <li>Server logs (IP address, time): up to 30 days.</li>
          <li>Account activity records in the security log: where the law requires.</li>
          <li>Encrypted backups: until they are replaced, at most 24 months, only for disaster recovery.</li>
        </ul>
        <p>More details: <a href="/privacy#en">Privacy Policy</a>.</p>
      </section>

      <p className={styles.footer}>
        © 2026 {COMPANY.legalName} ({COMPANY.legalNameEn}) · {COMPANY.addressEn} · {COMPANY.phone} · {COMPANY.email}
        <br />
        <a href="/terms">Terms of Service</a> · <a href="/privacy">Privacy Policy</a> · <a href="/about">About &amp; Contact</a>
      </p>
    </main>
  );
}
