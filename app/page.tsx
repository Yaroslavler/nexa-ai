"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Plus } from "lucide-react";
import gsap from "gsap";

const questions = [
  ["Что такое STALLCRUZ?", "STALLCRUZ — платформа с ИИ-инструментами для подготовки идей, сценариев, публикаций и контент-планов. Она помогает выстроить последовательный процесс работы с контентом."],
  ["Какие задачи можно решать на платформе?", "На платформе предусмотрены инструменты для поиска идей, написания сценариев, подготовки публикаций, планирования контента, адаптации материалов и формирования единого голоса бренда."],
  ["Нужны ли специальные навыки для работы?", "Нет. Достаточно описать задачу и контекст. Система помогает структурировать запрос и подготовить основу, которую можно доработать под свои цели."],
  ["Когда откроется регистрация?", "Регистрация пока закрыта. Информация об открытии доступа и условиях использования будет опубликована отдельно."]
];

export default function Home() {
  const [opened, setOpened] = useState<number | null>(null);
  const faqPanels = useRef<(HTMLDivElement | null)[]>([]);
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    faqPanels.current.forEach((panel, index) => {
      if (!panel) return;
      if (reduce) {
        gsap.set(panel, { height: index === opened ? "auto" : 0, opacity: index === opened ? 1 : 0 });
      } else if (index === opened) {
        gsap.fromTo(panel, { height: 0, opacity: 0 }, { height: "auto", opacity: 1, duration: .48, ease: "power3.out", overwrite: true });
      } else {
        gsap.to(panel, { height: 0, opacity: 0, duration: .32, ease: "power2.inOut", overwrite: true });
      }
    });
  }, [opened]);
  return <main className="sc-page mono-page">
    <header className="mono-header"><Link href="/" className="mono-brand" aria-label="STALLCRUZ — главная">S-C</Link><nav className="mono-nav"><a href="#tools">Инструменты</a><a href="#process">Как это работает</a><a href="#faq">Вопросы и ответы</a></nav><Link href="/login" className="mono-account">Личный кабинет <ArrowUpRight size={17}/></Link></header>
    <section className="mono-hero"><div className="mono-hero-kicker"><span>STALLCRUZ / CONTENT SYSTEM</span><span>01 — 06 / 2026</span></div><h1>Контент должен работать как система: от первой идеи до готовой публикации.</h1><div className="mono-hero-meta"><span>Меньше рутины</span><span>Больше смысла</span></div><div className="mono-scanline" aria-hidden="true">{Array.from({length:28},(_,i)=><span key={i} style={{width:(30+(i*19)%65)+'%',marginLeft:(i%4)*4+'%'} }/>)}</div><div className="mono-hero-bottom"><span>ИДЕИ / СЦЕНАРИИ / ПУБЛИКАЦИИ</span><Link href="/login" className="mono-button">Перейти к платформе <ArrowUpRight size={17}/></Link></div></section>
    <section className="mono-intro"><span className="mono-index">00 / ПРИНЦИП</span><h2>Не набор разрозненных генераторов. <em>Единый процесс создания контента.</em></h2><p>STALLCRUZ помогает превратить задачу в понятную структуру, а структуру — в материал, готовый к дальнейшей работе.</p></section>
    <section className="mono-tools" id="tools"><div className="mono-section-heading"><span className="mono-index">01 / ИНСТРУМЕНТЫ</span><h2>Всё необходимое.<br/>Ничего лишнего.</h2><p>Шесть направлений для основных этапов работы с контентом.</p></div><div className="mono-tools-list">{[['01','Идеи','Темы и углы подачи.'],['02','Сценарии','Структура видео и коротких роликов.'],['03','Публикации','Посты, заголовки и подписи.'],['04','Контент-план','Последовательная система публикаций.'],['05','Адаптация','Материалы под разные площадки.'],['06','Голос бренда','Единый стиль коммуникации.']].map(([n,t,d])=><article className="mono-tool-row" key={n}><span className="mono-row-number">{n}</span><h3>{t}</h3><p>{d}</p><ArrowUpRight size={19}/></article>)}</div></section>
    <section className="mono-process" id="process"><div className="mono-section-heading"><span className="mono-index">02 / ПРОЦЕСС</span><h2>От запроса<br/>к результату.</h2><p>Вы задаёте направление — система помогает оформить результат.</p></div><div className="mono-process-list">{[['01','Задайте контекст','Опишите проект, аудиторию и задачу.'],['02','Выберите инструмент','Определите формат будущего материала.'],['03','Доработайте результат','Внесите правки и подготовьте материал.']].map(([n,t,d])=><article className="mono-process-row" key={n}><span>{n}</span><div><h3>{t}</h3><p>{d}</p></div></article>)}</div></section>
    <section className="mono-faq" id="faq"><div className="mono-section-heading"><span className="mono-index">03 / ПОДДЕРЖКА</span><h2>Вопросы<br/>и ответы.</h2><p>Коротко о возможностях и принципах работы STALLCRUZ.</p></div><div className="mono-faq-list">{questions.map(([question,answer],index)=><article className="mono-faq-item" key={question}><button type="button" aria-expanded={opened===index} aria-controls={`faq-panel-${index}`} onClick={()=>setOpened(opened===index?null:index)}><span>{question}</span><span className={opened===index?"mono-faq-icon is-open":"mono-faq-icon"}><Plus size={21}/></span></button><div id={`faq-panel-${index}`} className="mono-faq-answer" ref={el=>{faqPanels.current[index]=el}} aria-hidden={opened!==index}><p>{answer}</p></div></article>)}</div></section>
    <section className="mono-final"><span className="mono-index">04 / СЛЕДУЮЩИЙ ШАГ</span><h2>Идея — это начало.<br/><em>Система — продолжение.</em></h2><Link href="/login" className="mono-button">Открыть STALLCRUZ <ArrowUpRight size={17}/></Link><span className="mono-final-mark" aria-hidden="true">S-C</span></section>
    <footer className="mono-footer"><Link href="/" className="mono-brand">S-C</Link><span>Инструменты для создания контента</span><span>© STALLCRUZ 2026</span><a href="#top" onClick={e=>{e.preventDefault();window.scrollTo({top:0,behavior:"smooth"})}}>Наверх ↑</a></footer>
  </main>;
}