"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Eye, EyeOff, LockKeyhole, Mail, Sparkles, Check, LoaderCircle } from "lucide-react";
import gsap from "gsap";

export default function LoginPage() {
  const [mode, setMode] = useState<"login" | "register">("login");
  const [showPassword, setShowPassword] = useState(false);
  const registrationEnabled = process.env.NEXT_PUBLIC_PUBLIC_REGISTRATION_ENABLED === "true";
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const panel = useRef<HTMLElement>(null);
  const router = useRouter();

  useEffect(() => {
    const node = panel.current;
    if (!node || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.from(".auth-brand, .auth-back-link", { y: -16, autoAlpha: 0, duration: .65, stagger: .08, ease: "power3.out" });
      gsap.from(".auth-aside-kicker, .auth-aside-title > span, .auth-aside-copy, .auth-aside-foot", { y: 25, autoAlpha: 0, duration: .8, stagger: .09, ease: "power4.out", delay: .12 });
      gsap.from(".auth-panel-card", { y: 28, autoAlpha: 0, duration: .8, ease: "power3.out", delay: .2 });
      gsap.to(".auth-orbit-ring", { rotate: 360, duration: 48, repeat: -1, ease: "none" });
    }, node);
    return () => ctx.revert();
  }, []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      const response = await fetch(mode === "login" ? "/api/auth/login" : "/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password, ...(mode === "register" ? { displayName } : {}) }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error ?? "Не удалось выполнить запрос.");
      router.push("/workspace");
      router.refresh();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Ошибка соединения. Попробуй ещё раз.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="sc-auth-page" ref={panel}>
      <section className="auth-aside">
        <header className="auth-topbar">
          <Link href="/" className="sc-brand auth-brand" aria-label="STALLCRUZ — главная">STALL<span>CRUZ</span><i>.</i></Link>
          <Link href="/" className="auth-back-link"><ArrowLeft size={17}/> На главную</Link>
        </header>
        <div className="auth-aside-content">
          <div className="auth-aside-kicker"><span/><span>ПРОСТРАНСТВО ДЛЯ РАБОТЫ С КОНТЕНТОМ</span></div>
          <h1 className="auth-aside-title"><span>ИДЕЯ.</span><span>СТРУКТУРА.</span><span className="auth-title-accent">РЕЗУЛЬТАТ<span>.</span></span></h1>
          <p className="auth-aside-copy">Все инструменты для создания контента — в одном месте. Продолжайте работу над своими идеями в STALLCRUZ.</p>
          <div className="auth-orbit-art" aria-hidden="true">
            <div className="auth-orbit-ring"><i/><i/><i/></div>
            <div className="auth-orbit-core">S<span>.</span></div>
            <div className="auth-orbit-label auth-orbit-label-one">IDEA / CONTENT</div>
            <div className="auth-orbit-label auth-orbit-label-two">SC — WORKSPACE</div>
          </div>
        </div>
        <footer className="auth-aside-foot"><span>МЕНЬШЕ РУТИНЫ. БОЛЬШЕ СОДЕРЖАНИЯ.</span><span>© STALLCRUZ 2026</span></footer>
      </section>

      <section className="auth-main">
        <div className="auth-panel-card">
          <div className="auth-panel-top"><span className="auth-panel-mark"><Sparkles size={19}/></span><span>ЛИЧНЫЙ КАБИНЕТ <i/></span></div>
          <div className="auth-panel-heading">
            <div className="auth-panel-overline">{mode === "login" ? "РАДЫ ВИДЕТЬ ВАС СНОВА" : "СОЗДАНИЕ АККАУНТА"}</div>
            <h2>{mode === "login" ? <>С возвращением<span>.</span></> : <>Начните создавать<span>.</span></>}</h2>
            <p>{mode === "login" ? "Войдите в аккаунт, чтобы продолжить работу." : "Создайте аккаунт и настройте своё рабочее пространство."}</p>
          </div>
          {registrationEnabled && <div className="auth-mode-switch" role="tablist" aria-label="Тип авторизации">
            <button type="button" role="tab" aria-selected={mode === "login"} className={mode === "login" ? "active" : ""} onClick={() => { setMode("login"); setError(""); }}>Вход</button>
            <button type="button" role="tab" aria-selected={mode === "register"} className={mode === "register" ? "active" : ""} onClick={() => { setMode("register"); setError(""); }}>Регистрация</button>
            <span className={mode === "register" ? "auth-switch-indicator register" : "auth-switch-indicator"}/>
          </div>}
          <form className="auth-form" onSubmit={submit}>
            {mode === "register" && <label className="auth-field"><span>ВАШЕ ИМЯ</span><div className="auth-input-wrap"><Sparkles size={19}/><input autoComplete="name" value={displayName} onChange={e => setDisplayName(e.target.value)} maxLength={80} placeholder="Как к вам обращаться" required/></div></label>}
            <label className="auth-field"><span>ЭЛЕКТРОННАЯ ПОЧТА</span><div className="auth-input-wrap"><Mail size={19}/><input type="email" autoComplete="email" required value={email} onChange={e => setEmail(e.target.value)} placeholder="name@example.com"/></div></label>
            <label className="auth-field"><span>ПАРОЛЬ</span><div className="auth-input-wrap"><LockKeyhole size={19}/><input type={showPassword ? "text" : "password"} autoComplete={mode === "login" ? "current-password" : "new-password"} required minLength={mode === "login" ? 1 : 12} maxLength={128} value={password} onChange={e => setPassword(e.target.value)} placeholder={mode === "login" ? "Введите пароль" : "Минимум 12 символов"}/><button type="button" className="auth-eye" onClick={() => setShowPassword(!showPassword)} aria-label={showPassword ? "Скрыть пароль" : "Показать пароль"}>{showPassword ? <EyeOff size={19}/> : <Eye size={19}/>}</button></div></label>
            {error && <div className="auth-error-message" role="alert">{error}</div>}
            <button type="submit" className="auth-submit" disabled={busy}>{busy ? <><LoaderCircle className="auth-spinner" size={19}/> Проверяем...</> : <>{mode === "login" ? "Войти в личный кабинет" : "Создать аккаунт"} <ArrowUpRight size={20}/></>}</button>
          </form>
          {!registrationEnabled && <div className="auth-closed-note"><span><Check size={16}/></span><p>Регистрация пока закрыта. Открытие доступа объявим отдельно.</p></div>}
          {registrationEnabled && <p className="auth-bottom-switch">{mode === "login" ? "Впервые здесь?" : "Уже есть аккаунт?"} <button type="button" onClick={() => { setMode(mode === "login" ? "register" : "login"); setError(""); }}>{mode === "login" ? "Создать аккаунт" : "Войти"}</button></p>}
          <div className="auth-security"><LockKeyhole size={15}/> ДАННЫЕ ПЕРЕДАЮТСЯ ПО ЗАЩИЩЁННОМУ СОЕДИНЕНИЮ</div>
        </div>
        <div className="auth-main-footer"><span>STALLCRUZ / ЛИЧНЫЙ КАБИНЕТ</span><Link href="/">На главную <ArrowRight size={15}/></Link></div>
      </section>
    </main>
  );
}
