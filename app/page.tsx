"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight, ArrowUpRight, Lightbulb, Clapperboard, FileText,
  CalendarDays, RefreshCw, AudioLines, ChevronDown, Menu, X
} from "lucide-react";

const tools = [
  { title: "Идеи", text: "Находите темы для публикаций и новых проектов.", icon: Lightbulb },
  { title: "Сценарии", text: "Создавайте сценарии для коротких и длинных видео.", icon: Clapperboard },
  { title: "Посты", text: "Пишите публикации, описания и подписи.", icon: FileText },
  { title: "Контент-план", text: "Планируйте публикации на удобный период.", icon: CalendarDays },
  { title: "Адаптация", text: "Преобразуйте материал под разные площадки и форматы.", icon: RefreshCw },
  { title: "Голос бренда", text: "Сохраняйте единый стиль общения с аудиторией.", icon: AudioLines },
];

const questions = [
  ["Что такое STALLCRUZ?", "Это платформа с ИИ-инструментами для создания идей, сценариев, постов и контент-планов."],
  ["Нужно ли уметь работать с искусственным интеллектом?", "Нет. Достаточно описать задачу обычными словами — сервис поможет подготовить результат."],
  ["Платформа уже доступна?", "Платформа находится в разработке. Открытие доступа объявим отдельно."],
  ["Сколько будет стоить использование?", "Стоимость и доступные тарифы опубликуем перед запуском."],
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [faqOpen, setFaqOpen] = useState<number | null>(0);
  const closeMenu = () => setMenuOpen(false);

  return (
    <main className="sc-clean">
      <header className="clean-nav">
        <Link href="/" className="clean-brand" aria-label="STALLCRUZ — главная">STALLCRUZ<span>.</span></Link>
        <nav className={menuOpen ? "clean-nav-links is-open" : "clean-nav-links"} aria-label="Основная навигация">
          <a href="#platform" onClick={closeMenu}>Платформа</a>
          <a href="#tools" onClick={closeMenu}>Инструменты</a>
          <a href="#process" onClick={closeMenu}>Как это работает</a>
          <a href="#faq" onClick={closeMenu}>Вопросы</a>
        </nav>
        <Link href="/login" className="clean-nav-login">Войти <ArrowUpRight size={16}/></Link>
        <button className="clean-menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Закрыть меню" : "Открыть меню"}>{menuOpen ? <X/> : <Menu/>}</button>
      </header>

      <section className="clean-hero">
        <div className="clean-hero-copy">
          <span className="clean-eyebrow"><i/> ПЛАТФОРМА ДЛЯ СОЗДАНИЯ КОНТЕНТА</span>
          <h1>Идеи, сценарии<br/>и посты — <span>в одном месте.</span></h1>
          <p>STALLCRUZ помогает создавать контент с помощью ИИ — от первой идеи до готового текста.</p>
          <Link href="/login" className="clean-button">Узнать о запуске <ArrowUpRight size={18}/></Link>
        </div>
        <div className="clean-example-wrap">
          <div className="clean-example">
            <div className="example-head"><span className="example-brand">S<span>.</span></span><span>Пример результата</span></div>
            <div className="example-body">
              <span className="example-type">ИДЕЯ ДЛЯ ПУБЛИКАЦИИ</span>
              <h2>Как привлечь первых клиентов</h2>
              <p>Три ошибки, которые мешают начинающему бизнесу находить клиентов.</p>
              <ol>
                <li><span>01</span> Нет чёткого предложения</li>
                <li><span>02</span> Нерегулярные публикации</li>
                <li><span>03</span> Непонимание своей аудитории</li>
              </ol>
            </div>
            <div className="example-foot"><span>Готовая основа для вашего контента</span><ArrowUpRight size={17}/></div>
          </div>
          <div className="clean-orbit orbit-one"/><div className="clean-orbit orbit-two"/>
        </div>
      </section>

      <section className="clean-intro clean-section" id="platform">
        <div className="clean-section-copy">
          <span className="clean-kicker">ПЛАТФОРМА</span>
          <h2>Всё для контента.<br/><span>В одном пространстве.</span></h2>
        </div>
        <p className="clean-section-description">Забудьте о десятках вкладок и разрозненных заметках. Работайте над идеями, текстами и планами в одном удобном месте.</p>
      </section>

      <section className="clean-tools clean-section" id="tools">
        <div className="clean-section-heading">
          <div><span className="clean-kicker">ВОЗМОЖНОСТИ</span><h2>Инструменты для<br/>каждой задачи</h2></div>
          <p>От поиска идеи до готового контента для публикации.</p>
        </div>
        <div className="clean-tool-grid">
          {tools.map(({ title, text, icon: Icon }) => (
            <article className="clean-tool-card" key={title}>
              <div className="clean-tool-icon"><Icon size={22} strokeWidth={1.7}/></div>
              <h3>{title}</h3><p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="clean-process clean-section" id="process">
        <div className="clean-section-heading">
          <div><span className="clean-kicker">ПРОСТОЙ ПРОЦЕСС</span><h2>От задачи<br/>до готового текста</h2></div>
          <p>Три понятных шага — без сложной настройки и специальных знаний.</p>
        </div>
        <div className="clean-steps">
          <article><span className="clean-step-number">01</span><h3>Опишите проект</h3><p>Расскажите о своей теме, аудитории и задаче.</p></article>
          <article><span className="clean-step-number">02</span><h3>Выберите формат</h3><p>Укажите, что хотите создать: идею, пост или сценарий.</p></article>
          <article><span className="clean-step-number">03</span><h3>Получите готовый текст</h3><p>Используйте результат или адаптируйте его под себя.</p></article>
        </div>
      </section>

      <section className="clean-audience clean-section">
        <div className="clean-section-heading">
          <div><span className="clean-kicker">ДЛЯ КОГО</span><h2>Для тех, кто<br/>работает с контентом</h2></div>
          <p>Меньше времени на подготовку — больше внимания развитию проекта.</p>
        </div>
        <div className="clean-audience-grid">
          <article><span className="audience-symbol">01</span><h3>Блогеры</h3><p>Находите новые темы и регулярно выпускайте интересные публикации.</p></article>
          <article><span className="audience-symbol">02</span><h3>SMM-специалисты</h3><p>Быстрее готовьте материалы и ведите несколько проектов.</p></article>
          <article><span className="audience-symbol">03</span><h3>Команды</h3><p>Упрощайте совместную работу над идеями и контентом.</p></article>
        </div>
      </section>

      <section className="clean-faq clean-section" id="faq">
        <div className="clean-faq-heading"><span className="clean-kicker">ВОПРОСЫ И ОТВЕТЫ</span><h2>Всё важное<br/>перед запуском</h2></div>
        <div className="clean-faq-list">
          {questions.map(([question, answer], index) => (
            <article className={faqOpen === index ? "clean-faq-item is-open" : "clean-faq-item"} key={question}>
              <button onClick={() => setFaqOpen(faqOpen === index ? null : index)} aria-expanded={faqOpen === index}>
                <span>{question}</span><ChevronDown size={20}/>
              </button>
              {faqOpen === index && <p>{answer}</p>}
            </article>
          ))}
        </div>
      </section>

      <section className="clean-cta">
        <div><span className="clean-kicker">STALLCRUZ</span><h2>Создавайте контент<br/><span>проще и быстрее.</span></h2><p>Узнайте, когда откроется доступ к платформе.</p></div>
        <Link href="/login" className="clean-button clean-button-light">Узнать о запуске <ArrowUpRight size={18}/></Link>
      </section>

      <footer className="clean-footer">
        <Link href="/" className="clean-brand">STALLCRUZ<span>.</span></Link>
        <div className="clean-footer-links"><a href="#platform">О платформе</a><a href="/privacy">Политика конфиденциальности</a><a href="/terms">Условия использования</a></div>
        <span className="clean-copyright">© 2026 STALLCRUZ</span>
      </footer>
    </main>
  );
}
