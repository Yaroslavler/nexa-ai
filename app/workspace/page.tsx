"use client";

import { FormEvent, useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Activity, ArrowUpRight, BadgeCheck, BookOpen, Check, ChevronRight, CircleHelp,
  Clapperboard, Clock3, FileText, FolderKanban, LayoutDashboard, LogOut, Menu,
  MessageSquareText, Plus, Settings2, Sparkles, Target, WandSparkles, X, Zap
} from "lucide-react";

type User = { id: string; email: string; display_name?: string | null };
type Project = { id: string; title: string; description?: string | null; updated_at: string };
type Generation = { id: string; capability: string; status: string; prompt?: string | null; created_at: string; charged_credits: number };
type Profile = { brandName: string; niche: string; audience: string; tone: string; notes: string };

const emptyProfile: Profile = { brandName: "", niche: "", audience: "", tone: "", notes: "" };
const tools = [
  { icon: WandSparkles, title: "Идеи для контента", detail: "Найди темы для следующей публикации", tag: "ИДЕИ" },
  { icon: Clapperboard, title: "Сценарий Reels / Shorts", detail: "Хук, структура, кадры и финал", tag: "ВИДЕО" },
  { icon: MessageSquareText, title: "Пост и подпись", detail: "Текст в стиле твоего проекта", tag: "ТЕКСТ" },
  { icon: Target, title: "Контент-план", detail: "План публикаций на неделю или месяц", tag: "ПЛАН" },
];

export default function WorkspacePage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [projects, setProjects] = useState<Project[]>([]);
  const [generations, setGenerations] = useState<Generation[]>([]);
  const [profile, setProfile] = useState<Profile>(emptyProfile);
  const [credits, setCredits] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);
  const [projectTitle, setProjectTitle] = useState("");
  const [projectDescription, setProjectDescription] = useState("");
  const [showProjectForm, setShowProjectForm] = useState(false);
  const [mobileNav, setMobileNav] = useState(false);

  const loadWorkspace = useCallback(async () => {
    setLoading(true);
    try {
      const meResponse = await fetch("/api/auth/me", { cache: "no-store" });
      if (meResponse.status === 401) { router.replace("/login"); return; }
      if (!meResponse.ok) throw new Error("Не удалось проверить авторизацию.");
      const me = await meResponse.json();
      setUser(me.user);
      const [projectRes, accountRes, historyRes, profileRes] = await Promise.all([
        fetch("/api/projects", { cache: "no-store" }),
        fetch("/api/account", { cache: "no-store" }),
        fetch("/api/generations", { cache: "no-store" }),
        fetch("/api/brand-profile", { cache: "no-store" }),
      ]);
      if (projectRes.ok) setProjects((await projectRes.json()).projects ?? []);
      if (accountRes.ok) setCredits((await accountRes.json()).credits?.available ?? 0);
      if (historyRes.ok) setGenerations((await historyRes.json()).generations ?? []);
      if (profileRes.ok) setProfile({ ...emptyProfile, ...(await profileRes.json()).profile });
    } catch (error) {
      setNotice(error instanceof Error ? error.message : "Ошибка загрузки кабинета.");
    } finally { setLoading(false); }
  }, [router]);

  useEffect(() => { void loadWorkspace(); }, [loadWorkspace]);

  async function createProject(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!projectTitle.trim()) return;
    setBusy(true); setNotice("");
    try {
      const response = await fetch("/api/projects", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: projectTitle, description: projectDescription }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error ?? "Не удалось создать проект.");
      setProjects(current => [data.project, ...current]);
      setProjectTitle(""); setProjectDescription(""); setShowProjectForm(false);
      setNotice("Проект создан.");
    } catch (error) { setNotice(error instanceof Error ? error.message : "Ошибка создания проекта."); }
    finally { setBusy(false); }
  }

  async function saveProfile(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setBusy(true); setNotice("");
    try {
      const response = await fetch("/api/brand-profile", {
        method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(profile),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error ?? "Не удалось сохранить настройки.");
      setProfile({ ...emptyProfile, ...data.profile }); setNotice("Профиль бренда сохранён.");
    } catch (error) { setNotice(error instanceof Error ? error.message : "Ошибка сохранения."); }
    finally { setBusy(false); }
  }

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" }).catch(() => undefined);
    router.replace("/"); router.refresh();
  }

  const displayName = user?.display_name || user?.email?.split("@")[0] || "Автор";
  const recent = generations.slice(0, 4);

  return <main className="workspace-shell">
    <aside className={mobileNav ? "workspace-sidebar mobile-open" : "workspace-sidebar"}>
      <Link href="/" className="brand workspace-brand"><span className="brand-mark">S<span>.</span></span><span className="brand-word">STALL<span>CRUZ</span></span></Link>
      <div className="workspace-side-label">РАБОЧЕЕ ПРОСТРАНСТВО</div>
      <nav className="workspace-nav">
        <a className="active" href="#overview" onClick={() => setMobileNav(false)}><LayoutDashboard size={17}/> Обзор</a>
        <a href="#projects" onClick={() => setMobileNav(false)}><FolderKanban size={17}/> Мои проекты <span>{projects.length}</span></a>
        <a href="#brand" onClick={() => setMobileNav(false)}><Settings2 size={17}/> Голос бренда</a>
        <a href="#history" onClick={() => setMobileNav(false)}><Clock3 size={17}/> История</a>
      </nav>
      <div className="workspace-sidebar-bottom">
        <div className="workspace-help"><CircleHelp size={17}/><div><b>Нужна помощь?</b><small>Раздел поддержки скоро появится</small></div></div>
        <button className="workspace-logout" onClick={logout}><LogOut size={16}/> Выйти из аккаунта</button>
      </div>
    </aside>

    <section className="workspace-main">
      <header className="workspace-topbar">
        <button className="workspace-mobile-toggle" onClick={() => setMobileNav(!mobileNav)} aria-label="Открыть меню">{mobileNav ? <X size={19}/> : <Menu size={19}/>}</button>
        <div className="workspace-breadcrumb">STALLCRUZ <ChevronRight size={13}/> <span>Рабочее пространство</span></div>
        <div className="workspace-top-actions"><div className="workspace-credit-pill"><Zap size={14}/><b>{credits === null ? "—" : credits}</b><span>кредитов</span></div><div className="workspace-avatar">{displayName.slice(0,1).toUpperCase()}</div></div>
      </header>

      <div className="workspace-content">
        {notice && <div className="workspace-notice" role="status">{notice}<button onClick={() => setNotice("")}><X size={14}/></button></div>}
        <section className="workspace-welcome" id="overview">
          <div><div className="workspace-kicker"><span/> CREATOR WORKSPACE</div><h1>Добро пожаловать, {displayName}.</h1><p>Твоё пространство для идей, публикаций и последовательной работы над контентом.</p></div>
          <div className="workspace-welcome-mark"><Sparkles size={28}/></div>
        </section>

        <section className="workspace-stats">
          <article><span className="workspace-stat-icon purple"><Zap size={17}/></span><div><small>ДОСТУПНО КРЕДИТОВ</small><b>{credits === null ? "—" : credits}</b><span>Текущий доступный баланс</span></div></article>
          <article><span className="workspace-stat-icon blue"><FolderKanban size={17}/></span><div><small>АКТИВНЫЕ ПРОЕКТЫ</small><b>{projects.length}</b><span>Твои контент-направления</span></div></article>
          <article><span className="workspace-stat-icon green"><Activity size={17}/></span><div><small>СОЗДАНО МАТЕРИАЛОВ</small><b>{generations.length}</b><span>В истории аккаунта</span></div></article>
        </section>

        <section className="workspace-section-block">
          <div className="workspace-section-heading"><div><div className="workspace-kicker">01 — START CREATING</div><h2>С чего начнём?</h2><p>Выбери инструмент для следующей задачи.</p></div><span className="workspace-soon">AI-ИНСТРУМЕНТЫ СКОРО</span></div>
          <div className="workspace-tools-grid">{tools.map((tool, i) => <article className="workspace-tool-card" key={tool.tag}><div className="workspace-tool-top"><span><tool.icon size={19}/></span><small>0{i+1}</small></div><label>{tool.tag}</label><h3>{tool.title}</h3><p>{tool.detail}</p><button disabled title="AI-генерация пока не подключена">Скоро доступно <ArrowUpRight size={14}/></button></article>)}</div>
        </section>

        <section className="workspace-section-block" id="projects">
          <div className="workspace-section-heading"><div><div className="workspace-kicker">02 — YOUR PROJECTS</div><h2>Мои проекты</h2><p>Разделяй контент по брендам, клиентам или каналам.</p></div><button className="workspace-primary-button" onClick={() => setShowProjectForm(!showProjectForm)}><Plus size={16}/> Новый проект</button></div>
          {showProjectForm && <form className="workspace-project-form" onSubmit={createProject}><label>Название проекта<input value={projectTitle} onChange={e=>setProjectTitle(e.target.value)} required maxLength={120} placeholder="Например, личный блог"/></label><label>Описание<input value={projectDescription} onChange={e=>setProjectDescription(e.target.value)} maxLength={2000} placeholder="О чём этот проект?"/></label><div><button className="workspace-primary-button" disabled={busy}>{busy ? "Создаём..." : "Создать проект"}</button><button type="button" className="workspace-cancel-button" onClick={()=>setShowProjectForm(false)}>Отмена</button></div></form>}
          {loading ? <div className="workspace-empty">Загружаем проекты…</div> : projects.length ? <div className="workspace-project-grid">{projects.map(project=><article className="workspace-project-card" key={project.id}><span><FolderKanban size={19}/></span><div><h3>{project.title}</h3><p>{project.description || "Контент-проект STALLCRUZ"}</p><small>Обновлён {new Date(project.updated_at).toLocaleDateString("ru-RU")}</small></div><ChevronRight size={17}/></article>)}</div> : <div className="workspace-empty"><span><FolderKanban size={21}/></span><b>Пока нет проектов</b><p>Создай первый проект, чтобы хранить материалы и настройки в одном месте.</p><button onClick={() => setShowProjectForm(true)}><Plus size={15}/> Создать первый проект</button></div>}
        </section>

        <section className="workspace-section-block" id="brand">
          <div className="workspace-section-heading"><div><div className="workspace-kicker">03 — BRAND CONTEXT</div><h2>Голос бренда</h2><p>Сохрани контекст, чтобы будущие инструменты учитывали особенности проекта.</p></div><span className="workspace-profile-status"><BadgeCheck size={15}/> НАСТРОЙКИ ПРОФИЛЯ</span></div>
          <form className="workspace-brand-form" onSubmit={saveProfile}>
            <label>Название бренда или проекта<input value={profile.brandName} onChange={e=>setProfile({...profile,brandName:e.target.value})} maxLength={120} placeholder="Например, STALLCRUZ"/></label>
            <label>Ниша<input value={profile.niche} onChange={e=>setProfile({...profile,niche:e.target.value})} maxLength={180} placeholder="Маркетинг, образование, lifestyle…"/></label>
            <label className="wide">Целевая аудитория<input value={profile.audience} onChange={e=>setProfile({...profile,audience:e.target.value})} maxLength={500} placeholder="Для кого создаёшь контент?"/></label>
            <label className="wide">Тон коммуникации<input value={profile.tone} onChange={e=>setProfile({...profile,tone:e.target.value})} maxLength={500} placeholder="Например: профессиональный, дружелюбный, с лёгкой иронией"/></label>
            <label className="wide">Дополнительные правила и особенности<textarea value={profile.notes} onChange={e=>setProfile({...profile,notes:e.target.value})} maxLength={3000} rows={4} placeholder="Слова, которых стоит избегать; особенности подачи; ключевые сообщения…"/></label>
            <div className="workspace-form-footer"><span>Эти настройки сохраняются в профиле твоего аккаунта.</span><button className="workspace-primary-button" disabled={busy}>{busy ? "Сохраняем..." : <><Check size={15}/> Сохранить профиль</>}</button></div>
          </form>
        </section>

        <section className="workspace-section-block" id="history">
          <div className="workspace-section-heading"><div><div className="workspace-kicker">04 — RECENT ACTIVITY</div><h2>Последние материалы</h2><p>История запросов и результатов твоего аккаунта.</p></div><span className="workspace-history-count">{generations.length} записей</span></div>
          {recent.length ? <div className="workspace-history-list">{recent.map(item=><article key={item.id}><span><FileText size={17}/></span><div><b>{item.prompt || "Материал без названия"}</b><small>{new Date(item.created_at).toLocaleString("ru-RU")}</small></div><label>{item.status === "succeeded" ? "Готово" : item.status === "failed" ? "Ошибка" : "В обработке"}</label></article>)}</div> : <div className="workspace-empty compact"><span><BookOpen size={20}/></span><b>История пока пуста</b><p>Когда генерация будет подключена, здесь появятся созданные материалы.</p></div>}
        </section>

        <footer className="workspace-footer"><span>© 2026 STALLCRUZ</span><span>Рабочее пространство для создателей контента</span><Link href="/">На главную <ArrowUpRight size={13}/></Link></footer>
      </div>
    </section>
  </main>;
}
