"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, Check, ChevronDown, Clapperboard, FileText, Lightbulb, Menu, MessageSquareText, Repeat2, Sparkles, Target, X } from "lucide-react";

const tools = [
  { icon: Lightbulb, number: "01", name: "Идеи для контента", desc: "Темы и рубрики под твою нишу, аудиторию и цели.", tag: "CONTENT IDEAS" },
  { icon: Clapperboard, number: "02", name: "Сценарии коротких видео", desc: "Хуки, развитие сюжета, кадры и сильный финал.", tag: "REELS & SHORTS" },
  { icon: MessageSquareText, number: "03", name: "Посты и подписи", desc: "Публикации, описания и тексты в нужной тональности.", tag: "SOCIAL COPY" },
  { icon: Repeat2, number: "04", name: "Адаптация контента", desc: "Превращай одну идею в несколько форматов и площадок.", tag: "REPURPOSE" },
  { icon: Target, number: "05", name: "Контент-план", desc: "Понятная система публикаций на неделю или месяц.", tag: "PLANNING" },
  { icon: FileText, number: "06", name: "Голос бренда", desc: "Сохраняй стиль, лексику и характер своего проекта.", tag: "BRAND VOICE" },
];
const faqs = [
  ["Что такое STALLCRUZ?", "Это рабочее пространство с AI-инструментами для авторов, блогеров и SMM-специалистов. Оно помогает пройти путь от идеи до готового контент-материала."],
  ["Нужно ли уметь писать промпты?", "Нет. Инструменты будут работать через понятные формы: ниша, аудитория, площадка, цель и желаемый стиль."],
  ["Какие площадки будут поддерживаться?", "На старте мы ориентируемся на форматы Telegram, ВКонтакте, YouTube Shorts и вертикальных видео. Доступность отдельных площадок и функций будет зависеть от их правил и API."],
  ["Можно ли попробовать бесплатно?", "Планируем бесплатный стартовый лимит, чтобы можно было оценить качество и рабочий процесс до покупки."],
  ["Когда появится оплата?", "Платежи подключим после завершения серверной части, проверки безопасности и выбора провайдера для российского рынка."],
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  return (
    <main className="marketing-shell editorial-shell">
      <header className="site-header editorial-header">
        <Link className="brand editorial-brand" href="/" aria-label="STALLCRUZ — главная"><span className="brand-mark">S<span>.</span></span><span className="brand-word">STALL<span>CRUZ</span></span></Link>
        <button className="mobile-menu" aria-label={menuOpen ? "Закрыть меню" : "Открыть меню"} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X size={20}/> : <Menu size={20}/>}</button>
        <nav className={menuOpen ? "site-nav open" : "site-nav"}>
          <a href="#tools" onClick={() => setMenuOpen(false)}>Инструменты</a><a href="#workflow" onClick={() => setMenuOpen(false)}>Процесс</a><a href="#pricing" onClick={() => setMenuOpen(false)}>Тарифы</a><a href="#faq" onClick={() => setMenuOpen(false)}>FAQ</a>
        </nav>
        <div className="header-actions"><Link className="header-login" href="/login">Войти</Link><Link className="button button-small" href="/login">Открыть пространство <ArrowUpRight size={14}/></Link></div>
      </header>
      <section className="hero-section editorial-hero">
        <div className="hero-copy"><div className="eyebrow"><span className="status-dot"/> YOUR CREATIVE WORKSPACE</div><h1>Идеи обретают<br/><em>форму.</em></h1><p className="hero-description">Пространство, где стратегия встречается с воображением. Создавай идеи, сценарии и публикации — без лишней рутины и бесконечных черновиков.</p><div className="hero-actions"><Link className="button" href="/login">Начать создавать <ArrowUpRight size={16}/></Link><a className="text-link" href="#tools">Исследовать платформу <ArrowDown size={14}/></a></div><div className="hero-proof"><span><Check size={14}/> Для авторов и команд</span><span><Check size={14}/> От идеи до публикации</span></div></div>
        <div className="hero-visual editorial-visual"><div className="visual-image"><div className="visual-image-caption"><span>THE CREATIVE PROCESS</span><span>01 — 06</span></div></div><div className="visual-note"><span className="note-star"><Sparkles size={17}/></span><div><small>СТУДИЯ ИДЕЙ</small><b>Твоя следующая<br/>сильная публикация.</b></div><ArrowUpRight size={18}/></div><div className="visual-index">STALLCRUZ / CONTENT STUDIO</div></div>
        <div className="hero-bottom-line"><span>01 / CREATIVE WORKSPACE</span><span>SCROLL TO EXPLORE ↓</span></div>
      </section>
      <section className="audience-strip editorial-strip"><span>СОЗДАНО ДЛЯ ТЕХ, КТО СОЗДАЁТ</span><div><b>Блогеры</b><i/><b>SMM-специалисты</b><i/><b>Креаторы</b><i/><b>Небольшие команды</b></div></section>
      <section className="section tools-section editorial-section" id="tools"><div className="section-intro"><div><div className="eyebrow">02 — THE TOOLKIT</div><h2>Меньше рутины.<br/><em>Больше замысла.</em></h2></div><p>Инструменты, которые поддерживают весь творческий цикл: от первого вопроса до материала, готового к публикации.</p></div><div className="feature-grid editorial-feature-grid">{tools.map((tool) => { const Icon = tool.icon; return <article className="feature-card editorial-feature-card" key={tool.number}><div className="feature-top"><span className="feature-icon"><Icon size={20}/></span><span>{tool.number}</span></div><small>{tool.tag}</small><h3>{tool.name}</h3><p>{tool.desc}</p><span className="feature-arrow"><ArrowUpRight size={17}/></span></article>; })}</div></section>
      <section className="workflow-section editorial-workflow" id="workflow"><div className="section workflow-inner"><div className="workflow-copy"><div className="eyebrow">03 — A CLEAR PROCESS</div><h2>От мысли<br/><em>к результату.</em></h2><p>Один раз расскажи о своём проекте. STALLCRUZ поможет сохранять контекст и создавать материалы в едином стиле.</p><Link className="text-link" href="/login">Открыть рабочее пространство <ArrowUpRight size={15}/></Link></div><div className="steps-list"><div className="step"><span>01</span><div><b>Задай контекст</b><p>Ниша, продукт, аудитория и тон коммуникации.</p></div><Check size={17}/></div><div className="step"><span>02</span><div><b>Выбери направление</b><p>Сценарий, пост, контент-план или новая идея.</p></div><Check size={17}/></div><div className="step"><span>03</span><div><b>Доработай и сохрани</b><p>Редактируй результат и собирай свою библиотеку материалов.</p></div><Sparkles size={17}/></div></div></div></section>
      <section className="section pricing-section editorial-section" id="pricing"><div className="section-intro"><div><div className="eyebrow">04 — ACCESS & PRICING</div><h2>Твой ритм.<br/><em>Твои возможности.</em></h2></div><p>Планируем гибкую модель: бесплатный доступ для знакомства и подписку для регулярной работы.</p></div><div className="pricing-grid"><article className="price-card editorial-price-card"><small>STARTER</small><h3>Бесплатно</h3><p>Чтобы познакомиться с платформой.</p><ul><li><Check size={15}/> Стартовый лимит генераций</li><li><Check size={15}/> Базовые инструменты</li><li><Check size={15}/> История материалов</li></ul><Link href="/login" className="button button-outline">Создать аккаунт <ArrowRight size={15}/></Link></article><article className="price-card price-featured editorial-price-featured"><div className="price-label">ДЛЯ РЕГУЛЯРНОЙ РАБОТЫ</div><small>PRO</small><h3>499 ₽ <span>/ месяц*</span></h3><p>Для авторов и специалистов, которые создают контент каждую неделю.</p><ul><li><Check size={15}/> Расширенный лимит генераций</li><li><Check size={15}/> Основные инструменты</li><li><Check size={15}/> Контекст и стиль проекта</li><li><Check size={15}/> Сохранённые материалы</li></ul><Link href="/login" className="button">Попробовать PRO <ArrowRight size={15}/></Link></article><article className="price-card editorial-price-card"><small>EXTRA CREDITS</small><h3>Пакеты кредитов</h3><p>Дополнительные возможности по мере необходимости.</p><ul><li><Check size={15}/> Дополнительные генерации</li><li><Check size={15}/> Без обязательной подписки</li><li><Check size={15}/> Поверх основного тарифа</li></ul><span className="price-coming">СКОРО ДОСТУПНО</span></article></div><p className="pricing-note">* Цена PRO предварительная. Оплата пока не подключена.</p></section>
      <section className="faq-section editorial-faq" id="faq"><div className="section faq-inner"><div><div className="eyebrow">05 — GOOD TO KNOW</div><h2>Есть вопросы?</h2><p>Самое важное о платформе и её запуске.</p></div><div className="faq-list">{faqs.map(([q,a],i)=><div className="faq-item" key={q}><button onClick={()=>setOpenFaq(openFaq===i?null:i)} aria-expanded={openFaq===i}><span>{q}</span><ChevronDown size={17} className={openFaq===i?"rotated":""}/></button>{openFaq===i&&<p>{a}</p>}</div>)}</div></div></section>
      <section className="final-cta editorial-cta"><div className="eyebrow">MAKE ROOM FOR GREAT IDEAS</div><h2>Создавай смелее.<br/><em>Думай шире.</em></h2><p>Твоя следующая идея начинается здесь.</p><Link className="button" href="/login">Войти в STALLCRUZ <ArrowUpRight size={16}/></Link><span className="cta-symbol">S.</span></section>
      <footer className="site-footer editorial-footer"><Link className="brand editorial-brand" href="/"><span className="brand-mark">S<span>.</span></span><span className="brand-word">STALL<span>CRUZ</span></span></Link><span>Рабочее пространство для создателей контента.</span><div><a href="#tools">Инструменты</a><a href="#pricing">Тарифы</a><a href="#faq">FAQ</a></div><small>© 2026 STALLCRUZ. Все права защищены.</small></footer>
    </main>
  );
}
