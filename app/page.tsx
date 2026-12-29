"use client";

import { useState } from "react";
import {
  AudioLines, ArrowDown, ArrowRight, ArrowUpRight, Check, ChevronDown,
  CircleHelp, Clapperboard, Compass, FileImage, FolderKanban, Layers3,
  MessageCircle, Plus, Search, Settings2, Sparkles, WandSparkles, Zap
} from "lucide-react";

const tools = [
  { title: "Изображения", subtitle: "Создавай визуалы из текста и референсов", category: "IMAGE STUDIO", icon: FileImage, tone: "violet", action: "Открыт раздел изображений. Подключение AI-модели будет следующим этапом." },
  { title: "Видео", subtitle: "Превращай идеи и кадры в движение", category: "VIDEO STUDIO", icon: Clapperboard, tone: "blue", action: "Открыт раздел видео. Подключение видеомоделей будет следующим этапом." },
  { title: "AI-чат", subtitle: "Исследуй идеи и работай с текстом", category: "AI ASSISTANT", icon: MessageCircle, tone: "orange", action: "Открыт AI-чат. Для ответов нужно подключить языковую модель." },
  { title: "Аудио", subtitle: "Голоса, озвучка и звуковые идеи", category: "AUDIO LAB", icon: AudioLines, tone: "pink", action: "Открыт аудиораздел. Подключение аудиомоделей будет следующим этапом." },
];

export default function Home() {
  const [prompt, setPrompt] = useState("");
  const [notice, setNotice] = useState("");
  const [mode, setMode] = useState<"image" | "video">("image");
  const [ratio, setRatio] = useState("16:9");

  function start() {
    setNotice(prompt.trim()
      ? "Идея готова. Для запуска генерации нужно подключить AI-провайдера и сервер очередей."
      : "Сначала напиши, что хочешь создать.");
  }

  return (
    <main className="studio-shell">
      <aside className="sidebar">
        <a className="brand" href="/" aria-label="STALLCRUZ — главная">
          <span className="brand-mark">S<span>.</span></span>
          <span className="brand-word">STALL<span>CRUZ</span></span>
        </a>

        <button className="workspace-switch" onClick={() => setNotice("Переключение рабочих пространств появится позже.")}>
          <span className="workspace-avatar">S</span>
          <span className="workspace-copy"><strong>Моё пространство</strong><small>Личный workspace</small></span>
          <ChevronDown size={15} />
        </button>

        <div className="nav-label">WORKSPACE</div>
        <nav className="side-nav" aria-label="Основная навигация">
          <button className="nav-item active" onClick={() => setNotice("Ты уже на главной странице.")}><Compass size={17}/>Обзор</button>
          <button className="nav-item" onClick={() => setNotice(tools[0].action)}><FileImage size={17}/>Изображения<span className="nav-soon">SOON</span></button>
          <button className="nav-item" onClick={() => setNotice(tools[1].action)}><Clapperboard size={17}/>Видео<span className="nav-soon">SOON</span></button>
          <button className="nav-item" onClick={() => setNotice(tools[2].action)}><MessageCircle size={17}/>AI-чат<span className="nav-soon">SOON</span></button>
          <button className="nav-item" onClick={() => setNotice(tools[3].action)}><AudioLines size={17}/>Аудио<span className="nav-soon">SOON</span></button>
          <button className="nav-item" onClick={() => setNotice("Проекты появятся после подключения базы данных.")}><FolderKanban size={17}/>Мои проекты</button>
        </nav>

        <div className="sidebar-bottom">
          <button className="nav-item" onClick={() => setNotice("Центр помощи появится перед публичным запуском.")}><CircleHelp size={17}/>Помощь</button>
          <button className="nav-item" onClick={() => setNotice("Настройки профиля появятся после завершения авторизации.")}><Settings2 size={17}/>Настройки</button>
          <div className="sidebar-user">
            <div className="user-avatar">G</div>
            <div><strong>Гость</strong><small>Демо-режим</small></div>
            <span className="user-menu">•••</span>
          </div>
        </div>
      </aside>

      <section className="studio-main">
        <header className="topbar">
          <div className="breadcrumbs"><span>Пространство</span><i>/</i><strong>Обзор</strong></div>
          <div className="top-actions">
            <button className="search-trigger" onClick={() => setNotice("Поиск по проектам и инструментам появится позже.")}><Search size={16}/><span>Поиск</span><kbd>⌘ K</kbd></button>
            <span className="credit-pill"><Zap size={14}/> 0 кредитов</span>
            <a className="sign-in" href="/login">Войти <ArrowUpRight size={14}/></a>
          </div>
        </header>

        <div className="studio-content">
          <section className="welcome-row">
            <div>
              <div className="eyebrow"><span className="eyebrow-dot"/> YOUR CREATIVE SPACE</div>
              <h1>Идеи становятся<br/><em>реальностью.</em></h1>
              <p className="welcome-copy">Твоя творческая студия с AI-инструментами для изображений, видео, текста и звука.</p>
              <div className="welcome-meta"><span><Check size={13}/> Всё в одном пространстве</span><span><Layers3 size={13}/> Единый рабочий процесс</span></div>
            </div>
            <div className="hero-art" aria-hidden="true">
              <div className="hero-art-grid"/>
              <div className="hero-art-glow"/>
              <div className="hero-orbit orbit-one"/>
              <div className="hero-orbit orbit-two"/>
              <div className="hero-core"><span>S</span></div>
              <div className="hero-art-caption"><span>SC / 001</span><span>CREATE WITHOUT LIMITS</span></div>
            </div>
          </section>

          <section className="prompt-panel">
            <div className="prompt-heading"><div><WandSparkles size={17}/><strong>С чего начнём?</strong></div><span>ТВОЯ ИДЕЯ — ТВОЙ СТАРТ</span></div>
            <textarea value={prompt} onChange={e => setPrompt(e.target.value)} placeholder="Опиши идею, которую хочешь воплотить..."/>
            <div className="prompt-footer">
              <div className="prompt-controls">
                <div className="mode-switch">
                  <button className={mode === "image" ? "selected" : ""} onClick={() => setMode("image")}><FileImage size={14}/> Изображение</button>
                  <button className={mode === "video" ? "selected" : ""} onClick={() => setMode("video")}><Clapperboard size={14}/> Видео</button>
                </div>
                <button className="ratio-button" onClick={() => setRatio(ratio === "16:9" ? "9:16" : ratio === "9:16" ? "1:1" : "16:9")}> <Layers3 size={14}/> {ratio} <ChevronDown size={13}/></button>
              </div>
              <button className="create-button" onClick={start}>Создать <ArrowRight size={16}/></button>
            </div>
          </section>

          {notice && <div className="notice" role="status"><span>{notice}</span><button onClick={() => setNotice("")} aria-label="Закрыть уведомление">×</button></div>}

          <section className="tools-section">
            <div className="section-heading"><div><div className="eyebrow">EXPLORE THE STUDIO</div><h2>Твои инструменты</h2></div><button onClick={() => setNotice("Новые инструменты будут добавляться по мере подключения моделей.")}>Все инструменты <ArrowUpRight size={15}/></button></div>
            <div className="tool-grid">
              {tools.map((tool, index) => {
                const Icon = tool.icon;
                return <button className={`tool-card ${tool.tone}`} key={tool.title} onClick={() => setNotice(tool.action)}>
                  <div className="tool-card-top"><span className="tool-icon"><Icon size={20}/></span><span className="tool-index">0{index + 1}</span></div>
                  <span className="tool-category">{tool.category}</span>
                  <strong>{tool.title}</strong>
                  <p>{tool.subtitle}</p>
                  <span className="tool-arrow"><ArrowUpRight size={17}/></span>
                </button>;
              })}
            </div>
          </section>

          <section className="bottom-grid">
            <div className="recent-panel">
              <div className="section-heading compact"><div><div className="eyebrow">YOUR WORK</div><h2>Последние проекты</h2></div><button onClick={() => setNotice("Сохранение проектов станет доступно после подключения базы данных.")}>Открыть проекты <ArrowUpRight size={14}/></button></div>
              <div className="empty-projects"><div className="empty-symbol"><Plus size={21}/></div><strong>Твоё пространство начинается здесь</strong><p>Созданные изображения, видео и другие работы будут собраны в одном месте.</p></div>
            </div>
            <div className="plan-panel">
              <div className="plan-top"><span className="plan-icon"><Zap size={16}/></span><span>ТЕКУЩИЙ ДОСТУП</span></div>
              <h3>Free workspace</h3>
              <p>Исследуй пространство и подготовь свои первые идеи.</p>
              <div className="plan-divider"/>
              <div className="plan-stat"><span>Доступно кредитов</span><strong>0</strong></div>
              <button onClick={() => setNotice("Тарифы и оплата появятся после подключения платёжной системы.")}>Посмотреть планы <ArrowUpRight size={14}/></button>
            </div>
          </section>

          <footer className="page-footer"><span>© 2026 STALLCRUZ</span><span>BUILT FOR CREATORS <ArrowDown size={11}/></span></footer>
        </div>
      </section>
    </main>
  );
}
