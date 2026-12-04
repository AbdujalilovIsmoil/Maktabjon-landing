import type { Metadata } from 'next';
import Link from 'next/link';
import styles from '../legal.module.css';
import { COMPANY } from '../../lib/company';

export const metadata: Metadata = {
  title: 'Maxfiylik siyosati — Maktabjon',
  description: 'Maktabjon ilovasi qanday ma’lumotlarni yig‘adi, nima uchun ishlatadi va qanday o‘chirish mumkin. Privacy Policy.',
};

const EMAIL = 'ismoilbek20050421@gmail.com';
const mail = <a href={`mailto:${EMAIL}`}>{EMAIL}</a>;
const del = <a href="/delete-account">www.maktabjon.app/delete-account</a>;

export default function PrivacyPage() {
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
        <h1>Maktabjon maxfiylik siyosati</h1>
        <p className={styles.updated}>So‘nggi yangilanish: 2026-yil 6-noyabr</p>
        <p>
          Maktabjon — O‘zbekistondagi oilalar uchun ota-ona nazorati va ta’lim ilovasi. Ushbu siyosat ilova qanday ma’lumotlarni
          yig‘ishi, ulardan qanday foydalanishi va ularni qanday o‘chirish mumkinligini tushuntiradi. Aloqa: {mail}.
        </p>

        <h2>1. Qanday ma’lumotlarni yig‘amiz</h2>
        <ul>
          <li><b>Hisob:</b> telefon raqami, ism, profil rasmi (ixtiyoriy), hudud, ilova tili va rol (ota-ona yoki o‘quvchi).</li>
          <li><b>Farzand profili:</b> ism, yosh, jins, sinf, hudud va maktab raqami, rasm.</li>
          <li><b>O‘qish:</b> tanlangan kasb, dars jarayoni, test natijalari, XP, olmos, reyting, yutuqlar, sertifikatlar va dars jadvali.</li>
          <li><b>AI o‘qituvchi:</b> o‘quvchi yozgan savollar va olingan javoblar, tushuntirish rasmlari.</li>
          <li><b>O‘yinlar:</b> o‘yinchi kodi, do‘stlar ro‘yxati, o‘yin natijalari. Ilovada foydalanuvchilar o‘rtasida chat yo‘q.</li>
          <li>
            <b>Bola qurilmasi</b> (faqat qurilma ota-onaga ulangan va ruxsat berilgan bo‘lsa): aniq joylashuv, jumladan ilova yopiq yoki
            ishlatilmayotgan paytda; o‘rnatilgan ilovalar ro‘yxati va ularning belgilari; ilovalarda o‘tkazilgan vaqt; ekranda qaysi
            ilova ochiqligi (Accessibility xizmati orqali, faqat limitlarni qo‘llash uchun); qurilma turi va Android versiyasi.
          </li>
          <li><b>Texnik:</b> bildirishnoma tokeni (Firebase), server jurnallari (IP manzil, vaqt va so‘rov yo‘li, 30 kun saqlanadi).</li>
          <li><b>Kamera:</b> faqat ulash QR kodini skanerlash va profil rasmini olish uchun. Tanlangan profil rasmidan boshqa tasvir saqlanmaydi.</li>
        </ul>
        <p>Ilovada reklama yo‘q. Reklama identifikatori, kontaktlar, SMS va mikrofon ishlatilmaydi.</p>

        <h2>2. Ma’lumotlardan qanday foydalanamiz</h2>
        <ul>
          <li>Ota-onaga farzandining joylashuvi, ekran vaqti va o‘quv natijalarini ko‘rsatish, limit va xavfsiz hududlarni qo‘llash.</li>
          <li>Darslar, testlar, AI o‘qituvchi, kasbiy yo‘nalish, reyting va o‘yinlarni ishlatish.</li>
          <li>Kirish kodini SMS orqali yuborish va bildirishnomalar jo‘natish.</li>
          <li>Xavfsizlik, firibgarlikning oldini olish va xatolarni tuzatish.</li>
        </ul>
        <p>Ma’lumotlar sotilmaydi va reklama uchun ishlatilmaydi.</p>

        <h2>3. Nazorat ochiq ishlaydi</h2>
        <p>
          Maktabjon faqat ota-onalar o‘z farzandlarini kuzatishi uchun mo‘ljallangan. Uni boshqa odamni, masalan turmush o‘rtog‘i yoki
          xodimni kuzatish uchun ishlatish taqiqlanadi. Bola qurilmasida ilova belgisi va doimiy bildirishnoma ko‘rinib turadi, har bir
          ruxsatdan oldin nima yig‘ilishi tushuntiriladi va rozilik so‘raladi. Ruxsatlarni telefon sozlamalaridan istalgan vaqt o‘chirish
          mumkin. Himoya o‘chirilsa, ota-onaga xabar boradi.
        </p>

        <h2>4. Bolalar ma’lumotlari</h2>
        <p>
          Ilovaning o‘quvchi qismidan bolalar foydalanadi, shuning uchun 13 yoshdan kichik bola ota-onasi ruxsati va ishtirokida ishlatishi
          kerak. Ota-ona farzand profilini yaratadi va o‘chira oladi. Bolalar ma’lumotlari reklama uchun ishlatilmaydi. Ota-ona AI suhbatlari
          matnini ko‘rmaydi; xavotirli mavzu aniqlansa, unga matnsiz umumiy ogohlantirish boradi.
        </p>

        <h2>5. Ma’lumotlar kimga uzatiladi</h2>
        <p>Faqat xizmatni ishlatish uchun quyidagi provayderlarga:</p>
        <ul>
          <li><b>OpenAI</b> (AQSh): AI o‘qituvchi uchun savollar va javoblar.</li>
          <li><b>Google Firebase</b>: bildirishnomalar va ularning tokeni.</li>
          <li><b>Eskiz</b> (O‘zbekiston): kirish kodi uchun telefon raqami.</li>
          <li><b>OpenStreetMap Nominatim va OpenFreeMap</b>: ota-ona ilovasida koordinatani manzilga aylantirish va xarita.</li>
        </ul>
        <p>Qonun talab qilgan hollardan tashqari ma’lumotlar boshqa uchinchi shaxslarga berilmaydi.</p>

        <h2>6. Xavfsizlik</h2>
        <p>
          Barcha aloqa HTTPS orqali shifrlanadi. Joylashuv serverda shifrlangan holda saqlanadi. Bazaga kirish cheklangan, zaxira nusxalari
          shifrlangan.
        </p>

        <h2>7. Saqlash muddati</h2>
        <p>
          Ma’lumotlar hisob faol bo‘lgan davrda saqlanadi. Joylashuv tarixi 30 kun saqlanadi, undan eskisi avtomatik o‘chiriladi; har qurilmaning
          faqat oxirgi nuqtasi profil yoki hisob o‘chirilguncha qoladi. Server jurnallari 30 kun saqlanadi. O‘chirilgan ma’lumotlar shifrlangan
          zaxira nusxalarida ular almashguncha, eng ko‘pi bilan 24 oy qolishi mumkin; bu nusxalar faqat tizimni favqulodda tiklash uchun ishlatiladi. Xavfsizlik jurnalida hisob faoliyati yozuvlari qonuniy zarurat bo‘yicha qolishi
          mumkin.
        </p>

        <h2>8. Hisob va ma’lumotlarni o‘chirish</h2>
        <p>
          Ilovada: <b>Profil → Sozlamalar → Hisobni o‘chirish</b> (ota-ona uchun: <b>Profil → Hisobni o‘chirish</b>). Ilovasiz: {del}. Hisob
          bilan birga bog‘liq ma’lumotlar ham o‘chiriladi. Ma’lumotlarni ko‘rish yoki tuzatish uchun {mail} manziliga yozing.
        </p>

        <h2>9. O‘zgarishlar va aloqa</h2>
        <p>Siyosat o‘zgarsa, shu sahifa va yuqoridagi sana yangilanadi. Savollar uchun: {mail}.</p>
        <p>
          Ma’lumotlar operatori: <b>{COMPANY.legalName}</b>, {COMPANY.addressUz}, tel. {COMPANY.phone}.
        </p>
      </section>

      <section id="ru" className={styles.block} lang="ru">
        <h1>Политика конфиденциальности Maktabjon</h1>
        <p className={styles.updated}>Последнее обновление: 6 ноября 2026 г.</p>
        <p>
          Maktabjon — приложение родительского контроля и обучения для семей в Узбекистане. Эта политика объясняет, какие данные собирает
          приложение, как их использует и как их можно удалить. Контакт: {mail}.
        </p>

        <h2>1. Какие данные мы собираем</h2>
        <ul>
          <li><b>Аккаунт:</b> номер телефона, имя, фото профиля (по желанию), регион, язык приложения и роль (родитель или ученик).</li>
          <li><b>Профиль ребёнка:</b> имя, возраст, пол, класс, регион и номер школы, фото.</li>
          <li><b>Обучение:</b> выбранная профессия, ход уроков, результаты тестов, XP, алмазы, рейтинг, достижения, сертификаты и расписание.</li>
          <li><b>ИИ-учитель:</b> вопросы ученика, полученные ответы и поясняющие изображения.</li>
          <li><b>Игры:</b> код игрока, список друзей, результаты игр. Чата между пользователями в приложении нет.</li>
          <li>
            <b>Устройство ребёнка</b> (только если устройство привязано к родителю и разрешения выданы): точное местоположение, в том числе
            когда приложение закрыто или не используется; список установленных приложений и их значки; время в приложениях; какое приложение
            открыто на экране (через службу Accessibility, только для применения лимитов); тип устройства и версия Android.
          </li>
          <li><b>Технические:</b> токен уведомлений (Firebase), журналы сервера (IP-адрес, время и путь запроса, хранятся 30 дней).</li>
          <li><b>Камера:</b> только для сканирования QR-кода привязки и съёмки фото профиля. Кроме выбранного фото профиля, изображения не сохраняются.</li>
        </ul>
        <p>В приложении нет рекламы. Рекламный идентификатор, контакты, SMS и микрофон не используются.</p>

        <h2>2. Как мы используем данные</h2>
        <ul>
          <li>Показывать родителю местоположение, экранное время и учебные результаты ребёнка, применять лимиты и безопасные зоны.</li>
          <li>Обеспечивать работу уроков, тестов, ИИ-учителя, профориентации, рейтинга и игр.</li>
          <li>Отправлять код входа по SMS и уведомления.</li>
          <li>Обеспечивать безопасность, предотвращать мошенничество и исправлять ошибки.</li>
        </ul>
        <p>Данные не продаются и не используются для рекламы.</p>

        <h2>3. Контроль работает открыто</h2>
        <p>
          Maktabjon предназначен только для того, чтобы родители следили за своими детьми. Использовать его для слежки за другими людьми,
          например супругом или сотрудником, запрещено. На устройстве ребёнка видны значок приложения и постоянное уведомление, перед каждым
          разрешением объясняется, что будет собираться, и запрашивается согласие. Разрешения можно отключить в настройках телефона в любое
          время. Если защита отключена, родитель получает уведомление.
        </p>

        <h2>4. Данные детей</h2>
        <p>
          Ученической частью приложения пользуются дети, поэтому ребёнок младше 13 лет должен пользоваться ей с разрешения и при участии
          родителя. Родитель создаёт профиль ребёнка и может его удалить. Данные детей не используются для рекламы. Родитель не видит текст
          чатов с ИИ; при обнаружении тревожной темы он получает общее предупреждение без текста.
        </p>

        <h2>5. Кому передаются данные</h2>
        <p>Только следующим поставщикам, для работы сервиса:</p>
        <ul>
          <li><b>OpenAI</b> (США): вопросы и ответы для ИИ-учителя.</li>
          <li><b>Google Firebase</b>: уведомления и их токен.</li>
          <li><b>Eskiz</b> (Узбекистан): номер телефона для кода входа.</li>
          <li><b>OpenStreetMap Nominatim и OpenFreeMap</b>: преобразование координат в адрес и карта в приложении родителя.</li>
        </ul>
        <p>Кроме случаев, предусмотренных законом, данные другим третьим лицам не передаются.</p>

        <h2>6. Безопасность</h2>
        <p>
          Вся связь шифруется по HTTPS. Местоположение хранится на сервере в зашифрованном виде. Доступ к базе ограничен, резервные копии
          зашифрованы.
        </p>

        <h2>7. Срок хранения</h2>
        <p>
          Данные хранятся, пока аккаунт активен. История местоположений хранится 30 дней, более старые данные удаляются автоматически; только
          последняя точка каждого устройства остаётся до удаления профиля или аккаунта. Журналы сервера хранятся 30 дней. Удалённые данные могут
          оставаться в зашифрованных резервных копиях до их замены, но не дольше 24 месяцев; эти копии используются только для аварийного
          восстановления. Записи о действиях в журнале безопасности могут сохраняться, если этого требует закон.
        </p>

        <h2>8. Удаление аккаунта и данных</h2>
        <p>
          В приложении: <b>Профиль → Настройки → Удалить аккаунт</b> (для родителя: <b>Профиль → Удалить аккаунт</b>). Без приложения: {del}.
          Вместе с аккаунтом удаляются связанные данные. Чтобы посмотреть или исправить данные, напишите на {mail}.
        </p>

        <h2>9. Изменения и контакты</h2>
        <p>При изменении политики обновятся эта страница и дата выше. Вопросы: {mail}.</p>
        <p>
          Оператор данных: <b>{COMPANY.legalName}</b>, {COMPANY.addressUz}, тел. {COMPANY.phone}.
        </p>
      </section>

      <section id="en" className={styles.block} lang="en">
        <h1>Maktabjon Privacy Policy</h1>
        <p className={styles.updated}>Last updated: November 6, 2026</p>
        <p>
          Maktabjon is a parental control and learning app for families in Uzbekistan. This policy explains what data the app collects, how it
          is used and how it can be deleted. Contact: {mail}.
        </p>

        <h2>1. Data we collect</h2>
        <ul>
          <li><b>Account:</b> phone number, name, profile photo (optional), region, app language and role (parent or student).</li>
          <li><b>Child profile:</b> name, age, gender, grade, region and school number, photo.</li>
          <li><b>Learning:</b> chosen career, lesson progress, test results, XP, diamonds, ranking, achievements, certificates and timetable.</li>
          <li><b>AI tutor:</b> questions typed by the student, the answers and explanatory images.</li>
          <li><b>Games:</b> player code, friends list and game results. The app has no chat between users.</li>
          <li>
            <b>Child’s device</b> (only if the device is linked to a parent and permissions are granted): precise location, including when the
            app is closed or not in use; the list of installed apps and their icons; time spent in apps; which app is open on screen (through
            the Accessibility service, only to enforce limits); device type and Android version.
          </li>
          <li><b>Technical:</b> notification token (Firebase) and server logs (IP address, time and request path, kept for 30 days).</li>
          <li><b>Camera:</b> only to scan the pairing QR code and take a profile photo. No images are stored other than the chosen profile photo.</li>
        </ul>
        <p>The app has no ads. It does not use the advertising ID, contacts, SMS or the microphone.</p>

        <h2>2. How we use data</h2>
        <ul>
          <li>To show a parent their child’s location, screen time and learning results, and to enforce limits and safe zones.</li>
          <li>To run lessons, tests, the AI tutor, career guidance, rankings and games.</li>
          <li>To send the sign-in code by SMS and to send notifications.</li>
          <li>For security, fraud prevention and fixing errors.</li>
        </ul>
        <p>Data is not sold and is not used for advertising.</p>

        <h2>3. Monitoring is transparent</h2>
        <p>
          Maktabjon is designed only for parents to monitor their own children. Using it to track anyone else, such as a spouse or an employee,
          is prohibited. On the child’s device the app icon and a persistent notification stay visible, and before each permission the app
          explains what will be collected and asks for consent. Permissions can be turned off in phone settings at any time. If protection is
          turned off, the parent is notified.
        </p>

        <h2>4. Children’s data</h2>
        <p>
          Children use the student part of the app, so a child under 13 must use it with a parent’s permission and involvement. The parent
          creates the child’s profile and can delete it. Children’s data is not used for advertising. A parent does not see the text of AI
          chats; if a worrying topic is detected, the parent gets a general alert without the text.
        </p>

        <h2>5. Who receives data</h2>
        <p>Only the following providers, to run the service:</p>
        <ul>
          <li><b>OpenAI</b> (USA): questions and answers for the AI tutor.</li>
          <li><b>Google Firebase</b>: notifications and their token.</li>
          <li><b>Eskiz</b> (Uzbekistan): phone number for the sign-in code.</li>
          <li><b>OpenStreetMap Nominatim and OpenFreeMap</b>: turning coordinates into an address and the map in the parent app.</li>
        </ul>
        <p>Except where the law requires, data is not given to other third parties.</p>

        <h2>6. Security</h2>
        <p>
          All communication is encrypted with HTTPS. Location is stored encrypted on the server. Database access is restricted and backups are
          encrypted.
        </p>

        <h2>7. Retention</h2>
        <p>
          Data is kept while the account is active. Location history is kept for 30 days and older points are deleted automatically; only the last
          point of each device stays until the profile or account is deleted. Server logs are kept for 30 days. Deleted data may remain in encrypted
          backups until they are replaced, for at most 24 months; those backups are used only for disaster recovery. Account activity records in the security log may be kept where the law requires.
        </p>

        <h2>8. Deleting your account and data</h2>
        <p>
          In the app: <b>Profile → Settings → Delete account</b> (for a parent: <b>Profile → Delete account</b>). Without the app: {del}. Related
          data is deleted together with the account. To see or correct your data, write to {mail}.
        </p>

        <h2>9. Changes and contact</h2>
        <p>If this policy changes, this page and the date above will be updated. Questions: {mail}.</p>
        <p>
          Data controller: <b>{COMPANY.legalName}</b> ({COMPANY.legalNameEn}), {COMPANY.addressEn}, phone {COMPANY.phone}.
        </p>
      </section>

      <p className={styles.footer}>
        © 2026 {COMPANY.legalName} ({COMPANY.legalNameEn}) · {COMPANY.addressEn} · {COMPANY.phone} · {COMPANY.email}
        <br />
        <a href="/terms">Terms of Service</a> · <a href="/privacy">Privacy Policy</a> · <a href="/about">About &amp; Contact</a>
      </p>
    </main>
  );
}
