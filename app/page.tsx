"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, ArrowRight, Menu, X, Sparkles, Play, WandSparkles, Clapperboard, MessageSquareText, CalendarDays, Repeat2, Layers3, MoveUpRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const capabilities = [
  { n: "01", title: "Идеи", desc: "Находи темы, которые хочется досмотреть и дочитать.", icon: Sparkles, tag: "FIND THE ANGLE" },
  { n: "02", title: "Сценарии", desc: "Превращай задумку в цепляющую историю для короткого видео.", icon: Clapperboard, tag: "MAKE IT MOVE" },
  { n: "03", title: "Тексты", desc: "Пиши посты, заголовки и подписи в своём голосе.", icon: MessageSquareText, tag: "SAY IT RIGHT" },
  { n: "04", title: "Контент-система", desc: "Собирай разрозненные идеи в последовательный план.", icon: CalendarDays, tag: "STAY IN MOTION" },
  { n: "05", title: "Новый формат", desc: "Адаптируй одну сильную мысль под разные площадки.", icon: Repeat2, tag: "MAKE MORE" },
  { n: "06", title: "Голос бренда", desc: "Сохраняй характер и узнаваемость каждой публикации.", icon: Layers3, tag: "SOUND LIKE YOU" },
];
const questions = [
  ["Для кого создан STALLCRUZ?", "Для авторов, блогеров, SMM-специалистов и небольших команд, которым важно регулярно выпускать качественный контент."],
  ["Нужно ли разбираться в промптах?", "Нет. Рабочий процесс строится вокруг понятных задач, контекста проекта и выбранного формата."],
  ["Какие инструменты доступны сейчас?", "Публичная витрина показывает направление продукта. AI-генерация и оплата пока находятся в разработке."],
  ["Когда можно будет зарегистрироваться?", "Регистрация откроется после завершения серверной части, проверки безопасности и подготовки инфраструктуры."],
];

export default function Home() {
  const root = useRef<HTMLElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [faqOpen, setFaqOpen] = useState<number | null>(0);

  useEffect(() => {
    const node = root.current;
    if (!node || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      const intro = gsap.timeline({ defaults: { ease: "power4.out" } });
      intro.from(".motion-nav", { y: -24, opacity: 0, duration: .8 })
        .from(".hero-kicker, .hero-title-line", { y: 70, opacity: 0, stagger: .12, duration: 1 }, "-=.35")
        .from(".hero-copy, .hero-console", { y: 45, opacity: 0, stagger: .18, duration: 1 }, "-=.65")
        .from(".hero-meta", { opacity: 0, duration: .7 }, "-=.3");
      gsap.to(".orbit-one", { rotation: 360, duration: 32, repeat: -1, ease: "none" });
      gsap.to(".orbit-two", { rotation: -360, duration: 46, repeat: -1, ease: "none" });
      gsap.to(".console-float", { y: -13, duration: 2.4, yoyo: true, repeat: -1, ease: "sine.inOut" });
      gsap.utils.toArray<HTMLElement>(".reveal-up").forEach((el) => {
        gsap.fromTo(el, { y: 65, opacity: 0 }, { y: 0, opacity: 1, duration: .9, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 86%", once: true } });
      });
      gsap.utils.toArray<HTMLElement>(".capability").forEach((el, i) => {
        gsap.fromTo(el, { y: 70, rotate: i % 2 ? 2 : -2, opacity: 0 }, { y: 0, rotate: 0, opacity: 1, duration: .85, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 88%", once: true } });
      });
      gsap.to(".marquee-track", { xPercent: -35, ease: "none", scrollTrigger: { trigger: ".marquee-wrap", start: "top bottom", end: "bottom top", scrub: 1 } });
      gsap.to(".manifesto-word", { yPercent: -18, ease: "none", scrollTrigger: { trigger: ".manifesto", start: "top bottom", end: "bottom top", scrub: 1 } });
    }, node);
    return () => ctx.revert();
  }, []);

  return (
    <main className="sc-site" ref={root}>
      <header className="sc-nav motion-nav">
        <Link href="/" className="sc-wordmark" aria-label="STALLCRUZ">STALLCRUZ</Link>
        <nav className={menuOpen ? "sc-links is-open" : "sc-links"}>
          <a href="#platform" onClick={() => setMenuOpen(false)}>Платформа</a>
          <a href="#workflow" onClick={() => setMenuOpen(false)}>Как работает</a>
          <a href="#plans" onClick={() => setMenuOpen(false)}>Доступ</a>
          <a href="#questions" onClick={() => setMenuOpen(false)}>Вопросы</a>
        </nav>
        <div className="sc-nav-end"><span className="sc-nav-status">CREATIVE SYSTEM / 01</span><Link href="/login" className="sc-nav-cta">Войти <ArrowUpRight size={15}/></Link></div>
        <button className="sc-menu" aria-label="Открыть меню" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
      </header>

      <section className="sc-hero">
        <div className="hero-ambient orbit-one"/><div className="hero-ambient orbit-two"/>
        <div className="hero-main">
          <div className="hero-kicker"><span className="kicker-line"/> THE CREATIVE ENGINE <span>EST. 2026</span></div>
          <h1 className="sc-display"><span className="hero-title-line">МЫСЛИ</span><span className="hero-title-line title-indent">СТАНОВЯТСЯ</span><span className="hero-title-line title-outline">КОНТЕНТОМ<span className="title-mark">®</span></span></h1>
          <div className="hero-bottom">
            <div className="hero-copy"><p>Твоя идея — отправная точка. STALLCRUZ помогает превратить её в сценарий, публикацию и систему, которая работает на тебя.</p><Link href="/login" className="sc-primary">Исследовать платформу <ArrowUpRight size={17}/></Link></div>
            <div className="hero-side-note"><span>01 / 04</span><span>IDEA → DIRECTION → CREATION → RESULT</span><a href="#platform">Листай, чтобы увидеть <ArrowDownRight size={16}/></a></div>
          </div>
        </div>
        <div className="hero-console">
          <div className="console-top"><span>STALLCRUZ / CREATIVE DESK</span><span className="console-live">PREVIEW MODE</span></div>
          <div className="console-body">
            <div className="console-label">YOUR NEXT BIG IDEA</div>
            <div className="console-prompt">Как сделать так, чтобы люди<br/><em>досмотрели до конца?</em></div>
            <div className="console-divider"/>
            <div className="console-result"><span className="result-symbol"><WandSparkles size={18}/></span><div><small>СЦЕНАРИЙ / 30 СЕКУНД</small><b>Начни не с ответа.<br/>Начни с неожиданности.</b></div><ArrowUpRight size={19}/></div>
            <div className="console-tags"><span>HOOK</span><span>STORY</span><span>PAYOFF</span></div>
          </div>
          <div className="console-float"><span className="float-icon"><Play size={14} fill="currentColor"/></span><span><b>Идея в движении</b><small>SHORT-FORM / READY TO SHAPE</small></span><span className="float-arrow">↗</span></div>
        </div>
        <div className="hero-footer"><span>INDEPENDENT CREATIVE PLATFORM</span><span>SCROLL TO DISCOVER ↓</span><span>55°45' N — DIGITAL SPACE</span></div>
      </section>

      <div className="marquee-wrap"><div className="marquee-track"><span>MAKE IDEAS MATTER</span><i>✳</i><span>CREATE WITH INTENT</span><i>✳</i><span>MAKE IDEAS MATTER</span><i>✳</i><span>CREATE WITH INTENT</span><i>✳</i></div></div>

      <section className="sc-manifesto manifesto" id="platform">
        <div className="manifesto-top reveal-up"><span>02 / THE POINT OF VIEW</span><span>LESS FRICTION. MORE CREATION.</span></div>
        <div className="manifesto-content"><p className="manifesto-lead reveal-up">Творчество не должно тонуть в рутине.</p><h2 className="sc-display manifesto-word">СОЗДАВАЙ.<br/><em>НЕ ЗАСТРЕВАЙ.</em></h2><div className="manifesto-bottom reveal-up"><p>Когда идеи, тексты и планы собраны в одном пространстве, появляется место для главного — твоего взгляда и твоего стиля.</p><span>STALLCRUZ IS BUILT<br/>FOR THE NEXT IDEA.</span></div></div>
      </section>

      <section className="sc-capabilities">
        <div className="cap-head reveal-up"><div><span className="sc-overline">03 / THE TOOLSET</span><h2 className="sc-display">ОДНА МЫСЛЬ.<br/><em>МНОГО ФОРМ.</em></h2></div><p>Инструменты не диктуют, что создавать. Они помогают быстрее добраться до того, что ты хочешь сказать.</p></div>
        <div className="cap-list">{capabilities.map((item) => { const Icon = item.icon; return <article className="capability" key={item.n}><span className="cap-number">{item.n}</span><div className="cap-icon"><Icon size={22}/></div><div className="cap-text"><small>{item.tag}</small><h3>{item.title}</h3><p>{item.desc}</p></div><span className="cap-arrow"><ArrowUpRight size={21}/></span></article>; })}</div>
        <div className="cap-foot"><span>TOOLS THAT MOVE WITH YOUR PROCESS</span><span>06 / 06</span></div>
      </section>

      <section className="sc-process" id="workflow">
        <div className="process-left reveal-up"><span className="sc-overline">04 / FROM THOUGHT TO OUTPUT</span><h2 className="sc-display">НЕ НУЖНО<br/>НАЧИНАТЬ<br/><em>С НУЛЯ.</em></h2><p>Один раз задай контекст проекта. Дальше развивай идеи, меняй форматы и сохраняй единый голос бренда.</p><Link href="/login" className="sc-text-link">Посмотреть рабочее пространство <ArrowUpRight size={16}/></Link></div>
        <div className="process-flow"><div className="flow-step reveal-up"><span>01</span><div><small>CONTEXT</small><b>Расскажи о проекте</b><p>Ниша, аудитория, цель и характер коммуникации.</p></div><span className="flow-symbol">↗</span></div><div className="flow-step reveal-up"><span>02</span><div><small>DIRECTION</small><b>Выбери направление</b><p>Идея, короткое видео, пост или контент-план.</p></div><span className="flow-symbol">↗</span></div><div className="flow-step reveal-up"><span>03</span><div><small>CREATION</small><b>Доработай результат</b><p>Уточняй, редактируй и собирай свою библиотеку.</p></div><span className="flow-symbol">↗</span></div></div>
      </section>

      <section className="sc-access" id="plans"><div className="access-copy reveal-up"><span className="sc-overline">05 / ACCESS</span><h2 className="sc-display">ТВОЙ ТЕМП.<br/><em>ТВОЙ МАСШТАБ.</em></h2><p>Начни с основ. Расширяй возможности, когда контента становится больше.</p></div><div className="access-panel reveal-up"><div className="access-row"><span>01 / STARTER</span><b>Базовый доступ</b><small>СТАРТОВЫЙ ЛИМИТ · ИСТОРИЯ МАТЕРИАЛОВ</small></div><div className="access-row"><span>02 / PRO</span><b>Для регулярной работы</b><small>РАСШИРЕННЫЕ ВОЗМОЖНОСТИ · СТИЛЬ ПРОЕКТА</small></div><div className="access-bottom"><span>ПЛАНИРУЕМАЯ ЦЕНА PRO — 499 ₽ / МЕСЯЦ*</span><span>* ПРЕДВАРИТЕЛЬНО. ОПЛАТА НЕ ПОДКЛЮЧЕНА.</span></div></div></section>

      <section className="sc-faq" id="questions"><div className="faq-heading reveal-up"><span className="sc-overline">06 / GOOD TO KNOW</span><h2 className="sc-display">ПО ДЕЛУ.</h2><p>Коротко о том, что важно знать перед стартом.</p></div><div className="sc-faq-list">{questions.map(([q,a],i)=><div className="sc-faq-item" key={q}><button onClick={()=>setFaqOpen(faqOpen===i?null:i)} aria-expanded={faqOpen===i}><span>0{i+1}</span><b>{q}</b><span className={faqOpen===i?"faq-plus active":"faq-plus"}>+</span></button>{faqOpen===i&&<p>{a}</p>}</div>)}</div></section>

      <section className="sc-last"><div className="last-orbit"/><span className="sc-overline reveal-up">YOUR NEXT IDEA STARTS HERE</span><h2 className="sc-display reveal-up">ПРИДУМАЙ<br/><em>БОЛЬШЕ.</em></h2><Link href="/login" className="sc-primary reveal-up">STALLCRUZ / ВХОД <MoveUpRight size={17}/></Link><span className="last-index">SC — 2026</span></section>
      <footer className="sc-footer"><Link href="/" className="sc-wordmark">STALLCRUZ</Link><span>Рабочее пространство для создателей контента.</span><div><a href="#platform">Платформа</a><a href="#plans">Доступ</a><a href="#questions">Вопросы</a></div><small>© 2026 STALLCRUZ</small></footer>
    </main>
  );
}
