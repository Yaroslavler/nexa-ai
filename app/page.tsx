"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";

const tools = [
  {
    title: "Идеи",
    description: "Находите интересные темы для публикаций и новых проектов.",
  },
  {
    title: "Сценарии",
    description: "Создавайте сценарии для коротких и длинных видео.",
  },
  {
    title: "Публикации",
    description: "Пишите посты, описания и подписи для социальных сетей.",
  },
  {
    title: "Контент-план",
    description: "Планируйте публикации и поддерживайте регулярность выхода.",
  },
  {
    title: "Адаптация",
    description: "Преобразуйте материалы под разные площадки и форматы.",
  },
  {
    title: "Голос бренда",
    description: "Сохраняйте единый стиль общения с вашей аудиторией.",
  },
];

const steps = [
  {
    title: "Задай контекст",
    description: "Расскажи о проекте, своей аудитории и целях.",
  },
  {
    title: "Выбери задачу",
    description: "Определи, что нужно создать: идею, пост или сценарий.",
  },
  {
    title: "Получи результат",
    description: "Используй готовый материал или адаптируй его под себя.",
  },
];

const audiences = [
  {
    title: "Авторам и блогерам",
    description: "Находите идеи и создавайте публикации для развития своего блога.",
  },
  {
    title: "SMM и маркетологам",
    description: "Быстрее готовьте материалы для клиентов и рекламных проектов.",
  },
  {
    title: "Командам и брендам",
    description: "Организуйте создание контента и поддерживайте единый стиль.",
  },
];

const questions = [
  {
    question: "Что такое STALLCRUZ?",
    answer:
      "Это платформа с ИИ-инструментами для создания идей, сценариев, публикаций и контент-планов.",
  },
  {
    question: "Нужно ли иметь опыт работы с ИИ?",
    answer: "Нет. Достаточно описать свою задачу обычными словами.",
  },
  {
    question: "Платформа уже доступна?",
    answer:
      "Сейчас STALLCRUZ находится в разработке. Открытие доступа будет объявлено отдельно.",
  },
  {
    question: "Сколько будет стоить использование?",
    answer:
      "Стоимость и доступные тарифы опубликуем перед запуском платформы.",
  },
];

export default function Home() {
  const [activeQuestion, setActiveQuestion] = useState<number | null>(0);

  return (
    <main className="sc-page">
      <header className="sc-header">
        <Link href="/" className="sc-logo">
          STALLCRUZ
        </Link>

        <nav className="sc-navigation" aria-label="Основная навигация">
          <a href="#tools">Инструменты</a>
          <a href="#process">Как это работает</a>
          <a href="#faq">FAQ</a>
        </nav>

        <Link href="/login" className="sc-login">
          Войти
        </Link>
      </header>

      <section className="sc-hero">
        <div className="sc-hero-content">
          <h1>Идеи, сценарии и посты в одном окне</h1>
          <p>
            Создавайте контент с помощью ИИ — от первой идеи до готовой
            публикации.
          </p>
          <Link href="/login" className="sc-primary-button">
            Открыть платформу
          </Link>
        </div>

        <article className="sc-example">
          <h2>Как привлечь первых клиентов</h2>
          <p>
            Три ошибки, которые мешают начинающему бизнесу находить клиентов.
          </p>
          <ul>
            <li>Нет чёткого предложения</li>
            <li>Нерегулярные публикации</li>
            <li>Непонимание своей аудитории</li>
          </ul>
        </article>
      </section>

      <section className="sc-section sc-tools" id="tools">
        <div className="sc-section-heading">
          <h2>6 инструментов для работы с контентом</h2>
          <p>
            Всё необходимое для создания и развития контента в одном
            пространстве.
          </p>
        </div>

        <div className="sc-tools-grid">
          {tools.map((tool) => (
            <article className="sc-card" key={tool.title}>
              <h3>{tool.title}</h3>
              <p>{tool.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="sc-section sc-process" id="process">
        <div className="sc-section-heading">
          <h2>Три шага до готового поста</h2>
          <p>
            От описания задачи до материала, который можно использовать.
          </p>
        </div>

        <div className="sc-steps-grid">
          {steps.map((step) => (
            <article className="sc-step-card" key={step.title}>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="sc-section sc-audience">
        <div className="sc-section-heading">
          <h2>Кому подойдёт STALLCRUZ</h2>
          <p>
            Для тех, кто создаёт контент самостоятельно или вместе с командой.
          </p>
        </div>

        <div className="sc-audience-grid">
          {audiences.map((audience) => (
            <article className="sc-card" key={audience.title}>
              <h3>{audience.title}</h3>
              <p>{audience.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="sc-section sc-faq" id="faq">
        <div className="sc-section-heading">
          <h2>Частые вопросы</h2>
          <p>Ответы на главные вопросы о платформе.</p>
        </div>

        <div className="sc-faq-list">
          {questions.map((item, index) => (
            <article className="sc-faq-item" key={item.question}>
              <button
                type="button"
                onClick={() =>
                  setActiveQuestion(
                    activeQuestion === index ? null : index
                  )
                }
                aria-expanded={activeQuestion === index}
              >
                <span>{item.question}</span>
                <ChevronDown
                  size={20}
                  className={
                    activeQuestion === index
                      ? "sc-faq-chevron active"
                      : "sc-faq-chevron"
                  }
                />
              </button>

              {activeQuestion === index && <p>{item.answer}</p>}
            </article>
          ))}
        </div>
      </section>

      <footer className="sc-footer">
        <Link href="/" className="sc-logo">
          STALLCRUZ
        </Link>
        <span>© 2026 STALLCRUZ</span>
      </footer>
    </main>
  );
}
