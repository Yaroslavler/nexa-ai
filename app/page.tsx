"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowDown, ArrowDownRight, ArrowUpRight, Check, ChevronDown,
  Clapperboard, Layers3, Menu, MessageSquareText, Repeat2, Sparkles, WandSparkles, X
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const tools = [
  { n: "01", title: "Идеи", text: "Находи сильные темы и новые углы для контента.", icon: Sparkles, output: "ТЕМА, КОТОРУЮ ЗАМЕТЯТ" },
  { n: "02", title: "Сценарии", text: "Строй истории с мощным началом и точным финалом.", icon: Clapperboard, output: "СЦЕНАРИЙ С ХУКОМ И ФИНАЛОМ" },
  { n: "03", title: "Публикации", text: "Создавай посты, заголовки и подписи в своём стиле.", icon: MessageSquareText, output: "ТЕКСТ, ГОТОВЫЙ К ПУБЛИКАЦИИ" },
  { n: "04", title: "Контент-план", text: "Превращай поток идей в понятную систему.", icon: Layers3, output: "ПЛАН НА НЕДЕЛЮ ИЛИ МЕСЯЦ" },
  { n: "05", title: "Адаптация", text: "Раскрывай одну идею в нескольких форматах.", icon: Repeat2, output: "ОДНА ИДЕЯ — РАЗНЫЕ ФОРМАТЫ" },
  { n: "06", title: "Голос бренда", text: "Сохраняй характер коммуникации в каждом тексте.", icon: WandSparkles, output: "ЕДИНЫЙ СТИЛЬ КОММУНИКАЦИИ" },
];

const questions = [
  ["Кому подойдёт STALLCRUZ?", "Авторам, блогерам, SMM-специалистам и небольшим командам, которые хотят создавать контент системно и без лишней рутины."],
  ["Нужно ли уметь писать промпты?", "Нет. Ты выбираешь задачу и задаёшь контекст проекта. Сложные инструкции не должны становиться отдельной работой."],
  ["Можно ли уже пользоваться всеми инструментами?", "Сейчас сайт показывает концепцию платформы. Инструменты AI и платёжная система ещё готовятся к запуску."],
  ["Когда откроется регистрация?", "Доступ откроется после завершения серверной части и обязательных проверок безопасности."],
];

export default function Home() {
  const root = useRef<HTMLElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeTool, setActiveTool] = useState(1);
  const [faqOpen, setFaqOpen] = useState<number | null>(0);

  useEffect(() => {
    const node = root.current;
    if (!node) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cleanups: Array<() => void> = [];
    const ctx = gsap.context(() => {
      if (reduce) return;
      const intro = gsap.timeline({ defaults: { ease: "power4.out" } });
      intro.from(".sc-nav", { y: -30, autoAlpha: 0, duration: .8 })
        .from(".hero-eyebrow", { y: 24, autoAlpha: 0, duration: .6 }, "-=.35")
        .from(".hero-line", { yPercent: 115, rotate: 3, autoAlpha: 0, stagger: .13, duration: 1.05 }, "-=.25")
        .from(".hero-description, .hero-actions", { y: 28, autoAlpha: 0, stagger: .12, duration: .75 }, "-=.55")
        .from(".hero-stage", { scale: .88, rotate: 4, autoAlpha: 0, duration: 1.1 }, "-=.8")
        .from(".hero-bottom", { autoAlpha: 0, y: 15, duration: .5 }, "-=.4");

      gsap.to(".hero-orbit", { rotate: 360, duration: 38, repeat: -1, ease: "none" });
      gsap.to(".hero-orbit-inner", { rotate: -360, duration: 27, repeat: -1, ease: "none" });
      gsap.to(".stage-card-main", { y: -13, duration: 3.2, repeat: -1, yoyo: true, ease: "sine.inOut" });
      gsap.to(".stage-card-float", { y: 12, rotate: 5, duration: 3.8, repeat: -1, yoyo: true, ease: "sine.inOut" });
      gsap.to(".hero-grid", { yPercent: 12, ease: "none", scrollTrigger: { trigger: ".sc-hero", start: "top top", end: "bottom top", scrub: 1.2 } });
      gsap.to(".ticker-track", { xPercent: -28, ease: "none", scrollTrigger: { trigger: ".ticker", start: "top bottom", end: "bottom top", scrub: 1 } });

      gsap.utils.toArray<HTMLElement>(".reveal").forEach((el) => {
        gsap.fromTo(el, { y: 70, autoAlpha: 0 }, {
          y: 0, autoAlpha: 1, duration: .95, ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%", once: true }
        });
      });
      gsap.utils.toArray<HTMLElement>(".tool-row").forEach((el, i) => {
        gsap.fromTo(el, { x: i % 2 ? 65 : -65, autoAlpha: 0 }, {
          x: 0, autoAlpha: 1, duration: .8, ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 90%", once: true }
        });
      });
      gsap.from(".process-card", {
        y: 80, rotate: (i) => i % 2 ? 3 : -3, autoAlpha: 0, stagger: .16, duration: .9, ease: "power3.out",
        scrollTrigger: { trigger: ".process-grid", start: "top 78%", once: true }
      });
      gsap.from(".closing-title span", {
        yPercent: 120, autoAlpha: 0, stagger: .12, duration: 1, ease: "power4.out",
        scrollTrigger: { trigger: ".sc-closing", start: "top 70%", once: true }
      });
      gsap.to(".closing-orbit", { scale: 1.18, opacity: .35, repeat: -1, yoyo: true, duration: 4, ease: "sine.inOut" });

      const magnetic = gsap.utils.toArray<HTMLElement>(".magnetic");
      magnetic.forEach((el) => {
        const moveX = gsap.quickTo(el, "x", { duration: .35, ease: "power3.out" });
        const moveY = gsap.quickTo(el, "y", { duration: .35, ease: "power3.out" });
        const enter = (event: PointerEvent) => {
          const r = el.getBoundingClientRect();
          moveX((event.clientX - r.left - r.width / 2) * .12);
          moveY((event.clientY - r.top - r.height / 2) * .12);
        };
        const leave = () => { moveX(0); moveY(0); };
        el.addEventListener("pointermove", enter);
        el.addEventListener("pointerleave", leave);
        cleanups.push(() => { el.removeEventListener("pointermove", enter); el.removeEventListener("pointerleave", leave); });
      });
    }, node);
    return () => { cleanups.forEach((cleanup) => cleanup()); ctx.revert(); };
  }, []);

  return (
    <main className="sc-site" ref={root}>
      <header className="sc-nav">
        <Link href="/" className="sc-brand" aria-label="STALLCRUZ">STALL<span>CRUZ</span><i>.</i></Link>
        <nav className={menuOpen ? "sc-nav-links is-open" : "sc-nav-links"}>
          <a href="#platform" onClick={() => setMenuOpen(false)}>Платформа</a>
          <a href="#tools" onClick={() => setMenuOpen(false)}>Инструменты</a>
          <a href="#process" onClick={() => setMenuOpen(false)}>Как это работает</a>
          <a href="#faq" onClick={() => setMenuOpen(false)}>FAQ</a>
        </nav>
        <div className="sc-nav-right"><span className="nav-status"><i/> CREATIVE PLATFORM</span><Link href="/login" className="nav-login">Войти <ArrowUpRight size={16}/></Link></div>
        <button className="nav-menu" aria-label={menuOpen ? "Закрыть меню" : "Открыть меню"} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
      </header>

      <section className="sc-hero">
        <div className="hero-grid"/>
        <div className="hero-orbit"><div className="hero-orbit-inner"/></div>
        <div className="hero-copy">
          <div className="hero-eyebrow"><span className="eyebrow-dot"/> ТВОРЧЕСТВО БЕЗ ЛИШНЕЙ РУТИНЫ</div>
          <h1 className="hero-title"><span className="hero-line">СОЗДАВАЙ</span><span className="hero-line">СМЕЛЕЕ<span className="hero-dot">.</span></span><span className="hero-line hero-outline">БЫСТРЕЕ.</span></h1>
          <p className="hero-description">От первой идеи до готового контента — в одном пространстве. Меньше хаоса. Больше сильных решений.</p>
          <div className="hero-actions"><Link href="/login" className="sc-button magnetic">Открыть платформу <ArrowUpRight size={18}/></Link><a href="#platform" className="sc-secondary">Узнать больше <ArrowDownRight size={18}/></a></div>
        </div>
        <div className="hero-stage" aria-label="Визуальная демонстрация платформы">
          <div className="stage-ring stage-ring-one"/><div className="stage-ring stage-ring-two"/>
          <div className="stage-index">SC / 001</div>
          <div className="stage-card-main">
            <div className="stage-top"><span className="stage-logo">S<span>.</span></span><span>CREATIVE WORKSPACE</span><span className="stage-live"><i/> LIVE IDEA</span></div>
            <div className="stage-content"><span className="stage-label">ТВОЯ СЛЕДУЮЩАЯ ИДЕЯ</span><h2>Сделай так,<br/>чтобы <em>досмотрели.</em></h2><div className="stage-rule"/></div>
            <div className="stage-output"><div className="output-icon"><WandSparkles size={20}/></div><div><span>РЕЗУЛЬТАТ</span><b>Сценарий короткого видео</b></div><ArrowUpRight size={19}/></div>
            <div className="stage-progress"><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/></div>
          </div>
          <div className="stage-card-float"><span className="float-spark"><Sparkles size={18}/></span><div><b>Идея найдена</b><span>ГОТОВА К РАЗВИТИЮ</span></div><Check size={17}/></div>
          <div className="stage-number">01<span>/</span>06</div>
        </div>
        <div className="hero-bottom"><span>ИДЕЯ → ФОРМАТ → РЕЗУЛЬТАТ</span><a href="#platform">ЛИСТАЙ ВНИЗ <ArrowDown size={14}/></a><span>БУДУЩЕЕ СОЗДАНИЯ КОНТЕНТА</span></div>
      </section>

      <div className="ticker"><div className="ticker-track"><span>THINK BIGGER</span><i>✳</i><span>MAKE IT MATTER</span><i>✳</i><span>CREATE MORE</span><i>✳</i><span>THINK BIGGER</span><i>✳</i><span>MAKE IT MATTER</span><i>✳</i><span>CREATE MORE</span><i>✳</i></div></div>

      <section className="sc-intro" id="platform">
        <div className="section-index reveal"><span>01</span> / НОВЫЙ ПОДХОД К КОНТЕНТУ</div>
        <div className="intro-layout">
          <h2 className="reveal">ТВОЯ ИДЕЯ<br/>ЗАСЛУЖИВАЕТ<br/><em>БОЛЬШЕГО.</em></h2>
          <div className="intro-side reveal"><div className="intro-mark">S<span>.</span></div><p>STALLCRUZ объединяет инструменты для создания контента в единый рабочий процесс. От первого импульса до публикации — без переключения между десятками сервисов.</p><a href="#tools">ПОСМОТРЕТЬ ВОЗМОЖНОСТИ <ArrowDownRight size={17}/></a></div>
        </div>
        <div className="intro-bottom reveal"><span>01 — ДУМАЙ</span><span>02 — СОЗДАВАЙ</span><span>03 — РАЗВИВАЙ</span><span className="intro-line"/></div>
      </section>

      <section className="sc-tools" id="tools">
        <div className="tools-heading reveal"><div><div className="section-index dark-index"><span>02</span> / ИНСТРУМЕНТЫ</div><h2>ОДНО ПРОСТРАНСТВО.<br/><em>БОЛЬШЕ ВОЗМОЖНОСТЕЙ.</em></h2></div><p>Всё, что помогает создавать регулярно, сохранять свой стиль и превращать идеи в результат.</p></div>
        <div className="tools-layout">
          <div className="tools-list">{tools.map((tool, i) => { const Icon = tool.icon; return <button key={tool.n} className={activeTool === i ? "tool-row active" : "tool-row"} onMouseEnter={() => setActiveTool(i)} onFocus={() => setActiveTool(i)} onClick={() => setActiveTool(i)}><span className="tool-num">{tool.n}</span><Icon className="tool-icon" size={23}/><span className="tool-name">{tool.title}</span><ArrowUpRight className="tool-arrow" size={21}/></button>; })}</div>
          <div className="tool-preview" aria-live="polite">
            <div className="preview-top"><span>STALLCRUZ / OUTPUT</span><span>0{activeTool + 1} — 06</span></div>
            <div className="preview-main"><div className="preview-symbol"><span>✳</span></div><span className="preview-overline">ИНСТРУМЕНТ ДЛЯ ТВОЕГО ПРОЦЕССА</span><h3>{tools[activeTool].title}<i>.</i></h3><p>{tools[activeTool].text}</p></div>
            <div className="preview-bottom"><span>{tools[activeTool].output}</span><ArrowUpRight size={19}/></div>
            <div className="preview-orbit"/>
          </div>
        </div>
      </section>

      <section className="sc-statement">
        <div className="statement-ghost">CREATE</div>
        <div className="statement-content reveal"><span className="section-index"><span>03</span> / ПРИНЦИП</span><h2>НЕ ТРАТЬ ВРЕМЯ<br/>НА <em>РУТИНУ.</em><br/>ТВОРИ.</h2><p>Пусть технологии берут на себя повторяющиеся задачи. Твоё внимание — для идей, которые действительно имеют значение.</p></div>
        <div className="statement-mark">SC<span>®</span></div>
      </section>

      <section className="sc-process" id="process">
        <div className="process-heading reveal"><div className="section-index"><span>04</span> / ПРОСТОЙ ПРОЦЕСС</div><h2>ОТ МЫСЛИ<br/><em>ДО ДЕЙСТВИЯ.</em></h2><p>Три понятных шага. Никакой сложной настройки.</p></div>
        <div className="process-grid">
          <article className="process-card"><span className="process-number">01</span><div className="process-icon"><Layers3 size={25}/></div><h3>Задай контекст</h3><p>Расскажи о проекте, аудитории и том, чего хочешь достичь.</p><span className="process-arrow">↗</span></article>
          <article className="process-card process-card-dark"><span className="process-number">02</span><div className="process-icon"><Sparkles size={25}/></div><h3>Выбери задачу</h3><p>Создай идею, сценарий, публикацию или план развития.</p><span className="process-arrow">↗</span></article>
          <article className="process-card"><span className="process-number">03</span><div className="process-icon"><ArrowUpRight size={25}/></div><h3>Доведи до результата</h3><p>Уточни детали, сохрани результат и используй его в работе.</p><span className="process-arrow">↗</span></article>
        </div>
      </section>

      <section className="sc-audience">
        <div className="audience-title reveal"><div className="section-index"><span>05</span> / ДЛЯ ТЕХ, КТО СОЗДАЁТ</div><h2>ТВОЙ КОНТЕНТ.<br/><em>ТВОИ ПРАВИЛА.</em></h2></div>
        <div className="audience-items reveal"><div><span>01</span><b>АВТОРАМ И БЛОГЕРАМ</b><p>Чтобы идеи не заканчивались.</p></div><div><span>02</span><b>SMM И МАРКЕТОЛОГАМ</b><p>Чтобы процессы работали системно.</p></div><div><span>03</span><b>КОМАНДАМ И БРЕНДАМ</b><p>Чтобы сохранять единый голос.</p></div></div>
      </section>

      <section className="sc-faq" id="faq">
        <div className="faq-heading reveal"><div className="section-index"><span>06</span> / ВОПРОСЫ И ОТВЕТЫ</div><h2>ЕСТЬ<br/><em>ВОПРОСЫ?</em></h2><p>Самое важное — коротко и по делу.</p></div>
        <div className="faq-list">{questions.map(([q, a], i) => <div className="faq-item" key={q}><button onClick={() => setFaqOpen(faqOpen === i ? null : i)} aria-expanded={faqOpen === i}><span>0{i + 1}</span><b>{q}</b><ChevronDown className={faqOpen === i ? "faq-chevron open" : "faq-chevron"}/></button><div className={faqOpen === i ? "faq-answer is-open" : "faq-answer"}><p>{a}</p></div></div>)}</div>
      </section>

      <section className="sc-closing">
        <div className="closing-orbit"/><div className="closing-kicker reveal">ТВОЯ СЛЕДУЮЩАЯ ИДЕЯ НАЧИНАЕТСЯ ЗДЕСЬ</div>
        <h2 className="closing-title"><span>СОЗДАВАЙ</span><span>БЕЗ <em>ГРАНИЦ.</em></span></h2>
        <Link href="/login" className="sc-button closing-button magnetic">ПЕРЕЙТИ К STALLCRUZ <ArrowUpRight size={19}/></Link>
        <div className="closing-stamp">STALLCRUZ / 2026</div>
      </section>

      <footer className="sc-footer"><Link href="/" className="sc-brand">STALL<span>CRUZ</span><i>.</i></Link><p>Пространство для идей, которые становятся контентом.</p><div className="footer-links"><a href="#platform">Платформа</a><a href="#tools">Инструменты</a><a href="#faq">Вопросы</a></div><span className="footer-copy">© 2026 STALLCRUZ</span></footer>
    </main>
  );
}
