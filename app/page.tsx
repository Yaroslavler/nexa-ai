"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight, ArrowUpRight, Check, ChevronDown, Clapperboard, FileText,
  Lightbulb, Menu, MessageSquareText, Repeat2, Sparkles, Target, X, Zap
} from "lucide-react";

const tools = [
  { icon: Lightbulb, number: "01", name: "Идеи для контента", desc: "Темы и рубрики под твою нишу, аудиторию и цели.", tag: "CONTENT IDEAS" },
  { icon: Clapperboard, number: "02", name: "Сценарии коротких видео", desc: "Хуки, развитие сюжета, кадры и финальный призыв к действию.", tag: "REELS & SHORTS" },
  { icon: MessageSquareText, number: "03", name: "Посты и подписи", desc: "Публикации, описания и серии постов в нужной тональности.", tag: "SOCIAL COPY" },
  { icon: Repeat2, number: "04", name: "Адаптация контента", desc: "Превращай одну идею в несколько форматов и площадок.", tag: "REPURPOSE" },
  { icon: Target, number: "05", name: "Контент-план", desc: "Собирай понятный план публикаций на неделю или месяц.", tag: "PLANNING" },
  { icon: FileText, number: "06", name: "Голос бренда", desc: "Сохраняй стиль, лексику и правила коммуникации проекта.", tag: "BRAND VOICE" },
];

const faqs = [
  ["Что такое STALLCRUZ?", "Это рабочее пространство с AI-инструментами для авторов, блогеров и SMM-специалистов. Оно помогает пройти путь от идеи до готового контент-материала."],
  ["Нужно ли уметь писать промпты?", "Нет. Инструменты будут работать через понятные формы: ниша, аудитория, площадка, цель и желаемый стиль."],
  ["Какие площадки будут поддерживаться?", "На старте мы ориентируемся на форматы Telegram, ВКонтакте, YouTube Shorts и вертикальных видео. Доступность отдельных площадок и функций будет зависеть от их правил и API."],
  ["Можно ли попробовать бесплатно?", "Планируем бесплатный стартовый лимит, чтобы можно было оценить качество и рабочий процесс до покупки."],
  ["Когда появится оплата?", "Платежи подключим после завершения серверной части, проверки безопасности и выбора провайдера, который подходит для российского рынка."],
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <main className="marketing-shell">
      <header className="site-header">
        <Link className="brand" href="/" aria-label="STALLCRUZ — главная">
          <span className="brand-mark">S<span>.</span></span>
          <span className="brand-word">STALL<span>CRUZ</span></span>
        </Link>
        <button className="mobile-menu" aria-label={menuOpen ? "Закрыть меню" : "Открыть меню"} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X size={20}/> : <Menu size={20}/>}</button>
        <nav className={menuOpen ? "site-nav open" : "site-nav"}>
          <a href="#tools" onClick={() => setMenuOpen(false)}>Инструменты</a>
          <a href="#workflow" onClick={() => setMenuOpen(false)}>Как это работает</a>
          <a href="#pricing" onClick={() => setMenuOpen(false)}>Тарифы</a>
          <a href="#faq" onClick={() => setMenuOpen(false)}>Вопросы</a>
        </nav>
        <div className="header-actions">
          <Link className="header-login" href="/login">Войти</Link>
          <Link className="button button-small" href="/login">Начать бесплатно <ArrowUpRight size={14}/></Link>
        </div>
      </header>

      <section className="hero-section">
        <div className="hero-backdrop"/>
        <div className="hero-copy">
          <div className="eyebrow"><span className="status-dot"/> AI WORKSPACE FOR CREATORS</div>
          <h1>Создавай контент.<br/><em>Не трать время</em><br/>на рутину.</h1>
          <p className="hero-description">Идеи, сценарии, посты и контент-планы в одном рабочем пространстве. STALLCRUZ помогает авторам и SMM-командам быстрее превращать задачи в готовые материалы.</p>
          <div className="hero-actions">
            <Link className="button" href="/login">Попробовать бесплатно <ArrowRight size={16}/></Link>
            <a className="text-link" href="#tools">Изучить инструменты <ArrowUpRight size={15}/></a>
          </div>
          <div className="hero-proof"><span><Check size={14}/> Без сложных промптов</span><span><Check size={14}/> Единый рабочий процесс</span></div>
        </div>
        <div className="hero-visual" aria-label="Предпросмотр рабочего пространства STALLCRUZ">
          <div className="visual-top"><div className="window-dots"><i/><i/><i/></div><span>STALLCRUZ / CONTENT STUDIO</span><span className="visual-live"><b/> WORKSPACE</span></div>
          <div className="visual-body">
            <div className="visual-sidebar"><div className="visual-logo">S.</div><div className="visual-side-active"><Sparkles size={15}/></div><div><Clapperboard size={15}/></div><div><FileText size={15}/></div><div><Target size={15}/></div></div>
            <div className="visual-work">
              <div className="visual-greeting"><small>ТВОЁ ПРОСТРАНСТВО</small><strong>Что создаём сегодня?</strong><span>Выбери задачу — остальное соберём вместе.</span></div>
              <div className="visual-prompt"><span><Sparkles size={14}/> Новая задача</span><p>Придумай 5 идей Reels для кофейни с авторским меню...</p><div className="visual-prompt-bottom"><small>Короткое видео · 9:16</small><b><ArrowRight size={14}/></b></div></div>
              <div className="visual-mini-grid"><div><Lightbulb size={15}/><b>Идеи</b><small>Найти тему</small></div><div><Clapperboard size={15}/><b>Сценарий</b><small>Собрать ролик</small></div><div><MessageSquareText size={15}/><b>Публикация</b><small>Написать текст</small></div></div>
            </div>
          </div>
          <div className="visual-glow"/>
          <div className="visual-float"><span><Zap size={14}/></span><div><b>От идеи к публикации</b><small>В одном пространстве</small></div></div>
        </div>
        <div className="hero-bottom-line"><span>01 / CONTENT WORKSPACE</span><span>BUILT FOR THE NEXT IDEA <ArrowDownIcon/></span></div>
      </section>

      <section className="audience-strip">
        <span>ДЛЯ ТЕХ, КТО СОЗДАЁТ КОНТЕНТ</span>
        <div><b>Блогеры</b><i/><b>SMM-специалисты</b><i/><b>Креаторы</b><i/><b>Небольшие команды</b></div>
      </section>

      <section className="section tools-section" id="tools">
        <div className="section-intro"><div><div className="eyebrow">01 — THE TOOLKIT</div><h2>Всё необходимое<br/><em>для твоего контента.</em></h2></div><p>Не набор разрозненных генераторов, а понятный набор инструментов для ежедневной работы над публикациями.</p></div>
        <div className="feature-grid">
          {tools.map((tool) => { const Icon = tool.icon; return <article className="feature-card" key={tool.number}><div className="feature-top"><span className="feature-icon"><Icon size={20}/></span><span>{tool.number}</span></div><small>{tool.tag}</small><h3>{tool.name}</h3><p>{tool.desc}</p><span className="feature-arrow"><ArrowUpRight size={17}/></span></article>; })}
        </div>
      </section>

      <section className="workflow-section" id="workflow">
        <div className="section workflow-inner">
          <div className="workflow-copy"><div className="eyebrow">02 — SIMPLE WORKFLOW</div><h2>От задачи<br/><em>до готового материала.</em></h2><p>Задай контекст один раз. Получай материалы, которые учитывают твою нишу, аудиторию, площадку и стиль общения.</p><Link className="text-link" href="/login">Открыть рабочее пространство <ArrowUpRight size={15}/></Link></div>
          <div className="steps-list">
            <div className="step"><span>01</span><div><b>Расскажи о проекте</b><p>Ниша, продукт, аудитория и тон коммуникации.</p></div><Check size={17}/></div>
            <div className="step"><span>02</span><div><b>Выбери формат и цель</b><p>Сценарий, пост, контент-план или новая идея.</p></div><Check size={17}/></div>
            <div className="step"><span>03</span><div><b>Получи основу и доработай</b><p>Редактируй результат и сохраняй удачные материалы.</p></div><Sparkles size={17}/></div>
          </div>
        </div>
      </section>

      <section className="section pricing-section" id="pricing">
        <div className="section-intro"><div><div className="eyebrow">03 — ACCESS & PRICING</div><h2>Начни бесплатно.<br/><em>Расти в своём темпе.</em></h2></div><p>Планируем гибкую модель: бесплатный доступ для знакомства, подписка для регулярной работы и разовые пакеты для дополнительных задач.</p></div>
        <div className="pricing-grid">
          <article className="price-card"><small>STARTER</small><h3>Бесплатно</h3><p>Чтобы попробовать рабочий процесс.</p><ul><li><Check size={15}/> Стартовый лимит генераций</li><li><Check size={15}/> Базовые инструменты</li><li><Check size={15}/> Личная история материалов</li></ul><Link href="/login" className="button button-outline">Создать аккаунт <ArrowRight size={15}/></Link></article>
          <article className="price-card price-featured"><div className="price-label">ДЛЯ РЕГУЛЯРНОЙ РАБОТЫ</div><small>PRO</small><h3>499 ₽ <span>/ месяц*</span></h3><p>Для авторов и специалистов, которые создают контент каждую неделю.</p><ul><li><Check size={15}/> Расширенный лимит генераций</li><li><Check size={15}/> Все основные инструменты</li><li><Check size={15}/> Контекст и стиль проекта</li><li><Check size={15}/> История и сохранённые шаблоны</li></ul><Link href="/login" className="button" >Попробовать PRO <ArrowRight size={15}/></Link></article>
          <article className="price-card"><small>EXTRA CREDITS</small><h3>Пакеты кредитов</h3><p>Для разовых задач без обязательной подписки.</p><ul><li><Check size={15}/> Дополнительные генерации</li><li><Check size={15}/> Покупка по мере необходимости</li><li><Check size={15}/> Кредиты поверх тарифа</li></ul><Link href="/login" className="button button-outline">Скоро доступно <ArrowRight size={15}/></Link></article>
        </div>
        <p className="pricing-note">* Цена PRO предварительная и будет подтверждена после расчёта стоимости AI-запросов и запуска платежей. Сейчас оплата не подключена.</p>
      </section>

      <section className="faq-section" id="faq"><div className="section faq-inner"><div><div className="eyebrow">04 — GOOD TO KNOW</div><h2>Остались вопросы?</h2><p>Коротко отвечаем о платформе и её запуске.</p></div><div className="faq-list">{faqs.map(([q,a],i)=><div className="faq-item" key={q}><button onClick={()=>setOpenFaq(openFaq===i?null:i)} aria-expanded={openFaq===i}><span>{q}</span><ChevronDown size={17} className={openFaq===i?"rotated":""}/></button>{openFaq===i&&<p>{a}</p>}</div>)}</div></div></section>

      <section className="final-cta"><div className="eyebrow">YOUR NEXT IDEA STARTS HERE</div><h2>Создавай больше.<br/><em>Оставайся собой.</em></h2><p>Собери свой контент-процесс в одном месте.</p><Link className="button" href="/login">Войти в STALLCRUZ <ArrowRight size={16}/></Link><div className="cta-orb"/></section>

      <footer className="site-footer"><Link className="brand" href="/"><span className="brand-mark">S<span>.</span></span><span className="brand-word">STALL<span>CRUZ</span></span></Link><span>Рабочее пространство для создателей контента.</span><div><a href="#tools">Инструменты</a><a href="#pricing">Тарифы</a><a href="#faq">FAQ</a></div><small>© 2026 STALLCRUZ. Все права защищены.</small></footer>
    </main>
  );
}

function ArrowDownIcon() { return <span aria-hidden="true">↓</span>; }
