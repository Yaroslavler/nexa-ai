"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, ChevronDown, Lightbulb, Clapperboard, FileText, CalendarDays, RefreshCw, AudioLines } from "lucide-react";

const tools = [
  { number: "01", title: "Идеи для контента", description: "Находите темы, которые отвечают интересам аудитории и помогают развивать проект.", icon: Lightbulb },
  { number: "02", title: "Сценарии видео", description: "Стройте понятные сценарии для Reels, Shorts и других видеоформатов.", icon: Clapperboard },
  { number: "03", title: "Тексты публикаций", description: "Готовьте посты, заголовки и подписи в нужной тональности.", icon: FileText },
  { number: "04", title: "Контент-план", description: "Собирайте идеи в последовательную систему публикаций.", icon: CalendarDays },
  { number: "05", title: "Адаптация материалов", description: "Перерабатывайте один материал под разные площадки и форматы.", icon: RefreshCw },
  { number: "06", title: "Голос бренда", description: "Поддерживайте единый стиль коммуникации во всех текстах.", icon: AudioLines },
];

const steps = [
  { number: "01", title: "Опишите задачу", description: "Расскажите о проекте, аудитории и результате, которого хотите добиться." },
  { number: "02", title: "Выберите инструмент", description: "Определите формат: идея, сценарий, публикация или контент-план." },
  { number: "03", title: "Доработайте результат", description: "Получите основу, внесите правки и подготовьте материал к публикации." },
];

const audiences = [
  { title: "Авторы и блогеры", description: "Чтобы регулярно выпускать интересный контент и развивать личный бренд." },
  { title: "SMM-специалисты", description: "Чтобы быстрее готовить материалы и системно вести проекты клиентов." },
  { title: "Бизнес и команды", description: "Чтобы согласовать коммуникацию и поддерживать единый стиль бренда." },
];

const questions = [
  { question: "Что такое STALLCRUZ?", answer: "STALLCRUZ — платформа с ИИ-инструментами для подготовки идей, сценариев, публикаций и контент-планов." },
  { question: "Нужен ли опыт работы с ИИ?", answer: "Нет. Достаточно описать задачу обычными словами. Сервис поможет сформировать структуру и подготовить первый вариант." },
  { question: "Когда откроется доступ?", answer: "Платформа находится в разработке. Открытие доступа будет объявлено отдельно после завершения подготовки." },
  { question: "Сколько будет стоить использование?", answer: "Информация о тарифах и условиях использования появится перед запуском платформы." },
];

export default function Home() {
  const [activeQuestion, setActiveQuestion] = useState<number | null>(0);

  return (
    <main className="sc-page">
      <header className="sc-header">
        <Link href="/" className="sc-logo" aria-label="STALLCRUZ — главная">STALLCRUZ<span>.</span></Link>
        <nav className="sc-navigation" aria-label="Основная навигация">
          <a href="#tools">Возможности</a><a href="#process">Как это работает</a><a href="#faq">Вопросы и ответы</a>
        </nav>
        <Link href="/login" className="sc-login">Личный кабинет <ArrowUpRight size={17}/></Link>
      </header>

      <section className="sc-hero">
        <div className="sc-hero-main">
          <div className="sc-eyebrow"><span/> ЕДИНОЕ ПРОСТРАНСТВО ДЛЯ КОНТЕНТА</div>
          <h1>Создавайте контент <em>с ясной идеей</em> и точной подачей.</h1>
          <p className="sc-hero-copy">STALLCRUZ помогает превращать задачи бизнеса и авторов в продуманные идеи, сценарии и публикации — в одном рабочем пространстве.</p>
          <div className="sc-hero-actions">
            <Link href="/login" className="sc-primary-button">Перейти в платформу <ArrowUpRight size={19}/></Link>
            <a href="#tools" className="sc-text-link">Изучить возможности <ArrowDownRight size={18}/></a>
          </div>
          <div className="sc-hero-note"><span>01 / 06</span><span>ОТ ПЕРВОЙ ИДЕИ ДО ГОТОВОГО МАТЕРИАЛА</span></div>
        </div>
        <div className="sc-hero-visual" aria-label="Пример рабочего пространства STALLCRUZ">
          <div className="sc-visual-top"><span>STALLCRUZ / WORKSPACE</span><span className="sc-live-dot">● READY TO CREATE</span></div>
          <div className="sc-visual-label">ВАША СЛЕДУЮЩАЯ ИДЕЯ</div>
          <div className="sc-visual-title">Сильный<br/><em>контент</em><br/>начинается здесь.</div>
          <div className="sc-visual-bottom"><span>ИДЕЯ → СТРУКТУРА → ПУБЛИКАЦИЯ</span><span className="sc-visual-symbol">S.</span></div>
        </div>
      </section>

      <section className="sc-proof-strip">
        <div><strong>6</strong><span>инструментов<br/>для контента</span></div>
        <div><strong>1</strong><span>единое рабочее<br/>пространство</span></div>
        <div><strong>∞</strong><span>направлений<br/>для развития идей</span></div>
        <p>Меньше времени на подготовку.<br/><b>Больше внимания содержанию.</b></p>
      </section>

      <section className="sc-section sc-tools" id="tools">
        <div className="sc-section-heading">
          <div><div className="sc-eyebrow sc-eyebrow-dark">ВОЗМОЖНОСТИ ПЛАТФОРМЫ</div><h2>Всё необходимое<br/>для сильного контента.</h2></div>
          <p>От поиска темы до финальной редакции. Выберите задачу — STALLCRUZ поможет выстроить следующий шаг.</p>
        </div>
        <div className="sc-tools-grid">
          {tools.map((tool) => { const Icon = tool.icon; return (
            <article className="sc-tool-card" key={tool.number}>
              <div className="sc-tool-card-top"><span>{tool.number}</span><Icon size={25} strokeWidth={1.6}/></div>
              <h3>{tool.title}</h3><p>{tool.description}</p><span className="sc-card-arrow"><ArrowUpRight size={20}/></span>
            </article>
          ); })}
        </div>
      </section>

      <section className="sc-process" id="process">
        <div className="sc-process-intro">
          <div className="sc-eyebrow">ПРОСТОЙ РАБОЧИЙ ПРОЦЕСС</div>
          <h2>От задачи<br/>к результату.</h2>
          <p>Не нужно разбираться в сложных настройках. Сосредоточьтесь на цели — остальное начинается с понятного диалога.</p>
          <Link href="/login" className="sc-process-link">Начать работу <ArrowUpRight size={18}/></Link>
        </div>
        <div className="sc-steps-grid">
          {steps.map(step => <article className="sc-step-card" key={step.number}><span className="sc-step-number">{step.number}</span><div><h3>{step.title}</h3><p>{step.description}</p></div><span className="sc-step-line"/></article>)}
        </div>
      </section>

      <section className="sc-audience">
        <div className="sc-audience-heading"><div className="sc-eyebrow sc-eyebrow-dark">ДЛЯ КОГО СОЗДАН STALLCRUZ</div><h2>Работает на<br/>ваши <em>задачи.</em></h2><p>Инструменты подходят тем, для кого контент — часть ежедневной работы и роста.</p></div>
        <div className="sc-audience-list">{audiences.map((item, index) => <article key={item.title}><span>0{index+1}</span><div><h3>{item.title}</h3><p>{item.description}</p></div><ArrowUpRight size={20}/></article>)}</div>
      </section>

      <section className="sc-faq" id="faq">
        <div className="sc-faq-heading"><div className="sc-eyebrow">ПОЛЕЗНАЯ ИНФОРМАЦИЯ</div><h2>Частые<br/>вопросы.</h2><p>Коротко о платформе и её запуске.</p></div>
        <div className="sc-faq-list">{questions.map((item, index) => <article className="sc-faq-item" key={item.question}><button type="button" onClick={() => setActiveQuestion(activeQuestion === index ? null : index)} aria-expanded={activeQuestion === index}><span>{item.question}</span><ChevronDown size={21} className={activeQuestion === index ? "sc-faq-chevron active" : "sc-faq-chevron"}/></button>{activeQuestion === index && <p>{item.answer}</p>}</article>)}</div>
      </section>

      <section className="sc-closing"><div className="sc-closing-inner"><div className="sc-eyebrow sc-eyebrow-dark">ВАШ СЛЕДУЮЩИЙ ШАГ</div><h2>Создавайте<br/><em>осмысленно.</em></h2><p>Соберите идеи в систему и превратите её в контент, который работает на ваши цели.</p><Link href="/login" className="sc-closing-button">Открыть STALLCRUZ <ArrowUpRight size={19}/></Link></div><span className="sc-closing-mark">S.</span></section>

      <footer className="sc-footer"><Link href="/" className="sc-logo">STALLCRUZ<span>.</span></Link><p>Инструменты для продуманного создания контента.</p><div className="sc-footer-links"><a href="#tools">Возможности</a><a href="#process">Процесс</a><a href="#faq">FAQ</a></div><span className="sc-footer-copy">© 2026 STALLCRUZ</span></footer>
    </main>
  );
}
