"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [mode, setMode] = useState<"login" | "register">("login");
  const registrationEnabled = process.env.NEXT_PUBLIC_PUBLIC_REGISTRATION_ENABLED === "true";
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const router = useRouter();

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
      setError(e instanceof Error ? e.message : "Ошибка соединения.");
    } finally {
      setBusy(false);
    }
  }

  return <main className="auth-page">
    <Link href="/" className="brand auth-brand" aria-label="STALLCRUZ — главная">
      <span className="brand-mark">S<span>.</span></span><span className="brand-word">STALL<span>CRUZ</span></span>
    </Link>
    <section className="auth-card">
      <div className="auth-eyebrow">YOUR CREATIVE WORKSPACE</div>
      <h1>{mode === "login" ? "С возвращением" : "Создать аккаунт"}</h1>
      <p>{mode === "login" ? "Войди, чтобы продолжить работу в STALLCRUZ." : "Создай аккаунт, чтобы сохранять проекты и историю."}</p>
      <form onSubmit={submit}>
        {mode === "register" && <label>Имя<input value={displayName} onChange={e=>setDisplayName(e.target.value)} maxLength={80} placeholder="Как к тебе обращаться" /></label>}
        <label>Email<input type="email" autoComplete="email" required value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com" /></label>
        <label>Пароль<input type="password" autoComplete={mode === "login" ? "current-password" : "new-password"} required minLength={mode === "login" ? 1 : 12} maxLength={128} value={password} onChange={e=>setPassword(e.target.value)} placeholder={mode === "login" ? "Твой пароль" : "Минимум 12 символов"} /></label>
        {error && <div className="auth-error" role="alert">{error}</div>}
        <button type="submit" disabled={busy}>{busy ? "Подожди..." : mode === "login" ? "Войти" : "Создать аккаунт"}</button>
      </form>
      {registrationEnabled && <div className="auth-switch">{mode === "login" ? "Впервые в STALLCRUZ?" : "Уже есть аккаунт?"} <button onClick={()=>{setMode(mode === "login" ? "register" : "login");setError("");}}>{mode === "login" ? "Создать аккаунт" : "Войти"}</button></div>}
      <small className="auth-footnote">Демо-версия. Не используй пароль от других сервисов.</small>
    </section>
    <div className="auth-back"><Link href="/">← Вернуться на главную</Link></div>
  </main>;
}
