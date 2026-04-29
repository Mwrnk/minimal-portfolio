import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'

export default function ProjectDiscentia() {
  const contentRef = useRef<HTMLElement>(null)
  const navListRef = useRef<HTMLUListElement>(null)

  useEffect(() => {
    const sections = contentRef.current?.querySelectorAll<HTMLElement>('.prose-section[id]') ?? []
    const navLinks = navListRef.current?.querySelectorAll<HTMLAnchorElement>('.nav-item a') ?? []

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            navLinks.forEach((a) => a.classList.remove('active'))
            const active = navListRef.current?.querySelector<HTMLAnchorElement>(
              `a[href="#${e.target.id}"]`
            )
            if (active) active.classList.add('active')
          }
        })
      },
      { rootMargin: '-20% 0px -70% 0px' }
    )

    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  return (
    <div className="shell">
      <aside className="sidebar">
        <Link className="back-link" to="/">
          <span>←</span> Index
        </Link>
        <ul className="nav-list" id="navList" ref={navListRef}>
          <li className="nav-item"><a href="#overview">Overview</a></li>
          <li className="nav-item"><a href="#motivation">Motivation</a></li>
          <li className="nav-item"><a href="#features">Features</a></li>
          <li className="nav-item"><a href="#stack">Stack</a></li>
          <li className="nav-item"><a href="#links">Links</a></li>
        </ul>
      </aside>

      <main className="project-content" ref={contentRef}>
        <div className="project-header">
          <div className="project-logo">
            <img src="/assets/discenti.svg" alt="Discentia" />
          </div>
          <h1 className="project-title">Discentia</h1>
        </div>
        <time className="project-meta" dateTime="2024">2024</time>

        <section className="prose-section" id="overview">
          <h2>Overview</h2>
          <p>
            Discentia is a study tool that makes your documents interactive. Upload any PDF — a
            textbook, a paper, a set of notes — and talk to it. Ask questions, get grounded
            answers, and generate flashcards to reinforce what you've learned.
          </p>
          <p>
            Built for students and self-learners who are tired of switching between a document and
            a chat window. Everything stays in one place, and the AI only reasons over what you
            actually uploaded — no hallucinated context.
          </p>
          <div className="media-screenshot">
            <img src="/uploads/discentia-screenshot.png" alt="Discentia app screenshot" />
          </div>
        </section>

        <section className="prose-section" id="motivation">
          <h2>Motivation</h2>
          <p>
            General-purpose AI assistants are useful, but they answer from training data — not
            from the specific material you're trying to learn. I wanted a tool that kept the
            document at the center: one where the AI is grounded in what you uploaded, and where
            nothing leaks out to a server you don't control.
          </p>
          <p>
            The local-first approach came from that same instinct. Academic notes and personal
            documents are private. Discentia stores everything on your device — embeddings, chat
            history, flashcard decks — so your study material stays yours.
          </p>
        </section>

        <section className="prose-section" id="features">
          <h2>Features</h2>
          <ul className="feature-list">
            <li>Semantic PDF parsing — upload any document and ask questions about it</li>
            <li>Grounded chat with multi-provider LLM support</li>
            <li>Flashcard generation with spaced repetition</li>
            <li>Local-first architecture — your data stays on your device</li>
          </ul>
        </section>

        <section className="prose-section" id="stack">
          <h2>Stack</h2>
          <ul className="stack-list">
            <li>Next.js — app framework, deployed on Vercel</li>
            <li>OpenAI &amp; Anthropic — LLM providers with a unified model switcher</li>
            <li>pdf.js — in-browser PDF parsing and text extraction</li>
            <li>IndexedDB — local vector storage for embeddings and chat history</li>
            <li>
              Retrieval-augmented generation — chunks, embeds, and retrieves relevant passages
              before each LLM call
            </li>
          </ul>
        </section>

        <section className="prose-section" id="links">
          <h2>Links</h2>
          <div className="cta-row">
            <a
              className="cta-btn primary"
              href="https://web-discentia.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
            >
              Open app ↗
            </a>
            <a
              className="cta-btn secondary"
              href="https://github.com/Mwrnk"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub ↗
            </a>
          </div>
        </section>
      </main>
    </div>
  )
}
