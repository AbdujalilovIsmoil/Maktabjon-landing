import type { Metadata } from 'next';
import Link from 'next/link';
import styles from '../legal.module.css';
import { COMPANY, mailHref, telHref } from '../../lib/company';

export const metadata: Metadata = {
  title: 'About us & Contact — Maktabjon',
  description: `Maktabjon is developed and operated by ${COMPANY.legalName} (${COMPANY.legalNameEn}), Uzbekistan. Company details and contacts.`,
};

const mail = <a href={mailHref}>{COMPANY.email}</a>;
const tel = <a href={telHref}>{COMPANY.phone}</a>;

export default function AboutPage() {
  return (
    <main className={styles.page}>
      <Link href="/" className={styles.home}>
        <img src="/logo.png" alt="" />
        Maktabjon
      </Link>
      <nav className={styles.langs} aria-label="Language">
        <a href="#en">English</a>
        <a href="#uz">O‘zbekcha</a>
        <a href="#ru">Русский</a>
      </nav>

      <section id="en" className={styles.block} lang="en">
        <h1>About Maktabjon</h1>
        <p>
          Maktabjon is a mobile app for families in Uzbekistan. It combines parental controls (location, screen time and app limits for a
          child’s device) with learning for school students in grades 5–11: video lessons based on the national textbooks, quizzes, an AI
          tutor, career guidance and leaderboards.
        </p>
        <p>
          The app and this website (www.maktabjon.app) are developed and operated by <b>{COMPANY.legalName}</b> ({COMPANY.legalNameEn}),
          a limited liability company registered in the Republic of Uzbekistan.
        </p>

        <h2 id="contact">Company details &amp; contact</h2>
        <ul>
          <li><b>Legal name:</b> {COMPANY.legalName} ({COMPANY.legalNameEn})</li>
          <li><b>Taxpayer ID (STIR):</b> {COMPANY.tin}</li>
          <li><b>Registered address:</b> {COMPANY.addressEn}</li>
          <li><b>Director:</b> {COMPANY.directorEn}</li>
          <li><b>Phone:</b> {tel}</li>
          <li><b>Email:</b> {mail}</li>
          <li><b>Website:</b> <a href="https://www.maktabjon.app">www.maktabjon.app</a></li>
        </ul>

        <h2>Legal</h2>
        <ul>
          <li><a href="/terms#en">Terms of Service</a></li>
          <li><a href="/privacy#en">Privacy Policy</a></li>
          <li><a href="/delete-account#en">Delete your account</a></li>
        </ul>
      </section>

      <section id="uz" className={styles.block} lang="uz">
        <h1>Biz haqimizda</h1>
        <p>
          Maktabjon — O‘zbekistondagi oilalar uchun mobil ilova: ota-ona nazorati (joylashuv, ekran vaqti, ilova limitlari) va 5–11-sinf
          o‘quvchilari uchun ta’lim (darsliklar asosidagi video darslar, testlar, AI o‘qituvchi, kasbiy yo‘nalish, reyting).
        </p>
        <p>
          Ilova va www.maktabjon.app sayti egasi va operatori — <b>{COMPANY.legalName}</b>.
        </p>

        <h2>Rekvizitlar va aloqa</h2>
        <ul>
          <li><b>Yuridik nomi:</b> {COMPANY.legalName}</li>
          <li><b>STIR:</b> {COMPANY.tin}</li>
          <li><b>Yuridik manzil:</b> {COMPANY.addressUz}</li>
          <li><b>Direktor:</b> {COMPANY.director}</li>
          <li><b>Telefon:</b> {tel}</li>
          <li><b>Email:</b> {mail}</li>
        </ul>
        <p>
          <a href="/terms">Foydalanish shartlari</a> · <a href="/privacy">Maxfiylik siyosati</a> ·{' '}
          <a href="/delete-account">Hisobni o‘chirish</a>
        </p>
      </section>

      <section id="ru" className={styles.block} lang="ru">
        <h1>О нас</h1>
        <p>
          Maktabjon — мобильное приложение для семей Узбекистана: родительский контроль (местоположение, экранное время, лимиты приложений)
          и обучение для учеников 5–11 классов (видеоуроки по школьным учебникам, тесты, AI-учитель, профориентация, рейтинг).
        </p>
        <p>
          Владелец и оператор приложения и сайта www.maktabjon.app — <b>{COMPANY.legalName}</b>.
        </p>

        <h2>Реквизиты и контакты</h2>
        <ul>
          <li><b>Юридическое название:</b> {COMPANY.legalName}</li>
          <li><b>ИНН:</b> {COMPANY.tin}</li>
          <li><b>Юридический адрес:</b> {COMPANY.addressUz}</li>
          <li><b>Директор:</b> {COMPANY.director}</li>
          <li><b>Телефон:</b> {tel}</li>
          <li><b>Email:</b> {mail}</li>
        </ul>
        <p>
          <a href="/terms#ru">Условия использования</a> · <a href="/privacy#ru">Политика конфиденциальности</a> ·{' '}
          <a href="/delete-account#ru">Удаление аккаунта</a>
        </p>
      </section>

      <p className={styles.footer}>
        © 2026 {COMPANY.legalName} · <a href="https://www.maktabjon.app">www.maktabjon.app</a>
      </p>
    </main>
  );
}
