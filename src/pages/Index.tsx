import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { useNavigate } from 'react-router-dom'
import { DotmSquare1 } from '@/components/ui/dotm-square-1'
import { RippleAvatar, DEFAULT_SHADER_CONFIG, type ShaderConfig } from '../components/RippleAvatar'

const CLOCKS = [
  { city: 'São Paulo', tz: 'America/Sao_Paulo' },
  { city: 'New York', tz: 'America/New_York' },
  { city: 'London', tz: 'Europe/London' },
  { city: 'Tokyo', tz: 'Asia/Tokyo' },
]

function formatTime(tz: string) {
  return new Date().toLocaleTimeString('en-US', {
    timeZone: tz,
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  })
}

function WorldClock() {
  const [times, setTimes] = useState(() => CLOCKS.map((c) => formatTime(c.tz)))

  useEffect(() => {
    const id = setInterval(() => setTimes(CLOCKS.map((c) => formatTime(c.tz))), 1000)
    return () => clearInterval(id)
  }, [])

  return (
    <div className="world-clock">
      {CLOCKS.map((c, i) => (
        <div className="clock-item" key={c.city}>
          <span className="clock-city">{c.city}</span>
          <span className="clock-time">{times[i]}</span>
        </div>
      ))}
    </div>
  )
}

function FolderWidget({ onClick }: { onClick: () => void }) {
  return (
    <div
      className="folder-widget"
      role="button"
      tabIndex={0}
      aria-label="Open projects"
      onClick={onClick}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') onClick() }}
    >
      <div className="folder-scene">
        <div className="doc doc-1">
          <svg viewBox="0 0 34 42" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="1" y="1" width="32" height="40" rx="4" fill="#fff" stroke="#d4d1cc" strokeWidth="1.2"/>
            <rect x="7" y="11" width="20" height="1.5" rx="0.75" fill="#d4d1cc"/>
            <rect x="7" y="16" width="14" height="1.5" rx="0.75" fill="#d4d1cc"/>
            <rect x="7" y="21" width="18" height="1.5" rx="0.75" fill="#d4d1cc"/>
            <rect x="7" y="26" width="10" height="1.5" rx="0.75" fill="#d4d1cc"/>
          </svg>
        </div>
        <div className="doc doc-2">
          <svg viewBox="0 0 34 42" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="1" y="1" width="32" height="40" rx="4" fill="#fff" stroke="#d4d1cc" strokeWidth="1.2"/>
            <rect x="7" y="11" width="20" height="1.5" rx="0.75" fill="#d4d1cc"/>
            <rect x="7" y="16" width="16" height="1.5" rx="0.75" fill="#d4d1cc"/>
            <rect x="7" y="21" width="12" height="1.5" rx="0.75" fill="#d4d1cc"/>
            <rect x="7" y="26" width="18" height="1.5" rx="0.75" fill="#d4d1cc"/>
          </svg>
        </div>
        <div className="doc doc-3">
          <svg viewBox="0 0 34 42" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="1" y="1" width="32" height="40" rx="4" fill="#fff" stroke="#d4d1cc" strokeWidth="1.2"/>
            <rect x="7" y="11" width="18" height="1.5" rx="0.75" fill="#d4d1cc"/>
            <rect x="7" y="16" width="20" height="1.5" rx="0.75" fill="#d4d1cc"/>
            <rect x="7" y="21" width="10" height="1.5" rx="0.75" fill="#d4d1cc"/>
            <rect x="7" y="26" width="15" height="1.5" rx="0.75" fill="#d4d1cc"/>
          </svg>
        </div>
        <svg className="folder-icon" viewBox="0 0 64 52" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M2 12C2 9.79 3.79 8 6 8H24L28 14H58C60.21 14 62 15.79 62 18V46C62 48.21 60.21 50 58 50H6C3.79 50 2 48.21 2 46V12Z" fill="#f0ece6" stroke="#c8c4be" strokeWidth="1.2"/>
          <path d="M2 20H62V46C62 48.21 60.21 50 58 50H6C3.79 50 2 48.21 2 46V20Z" fill="#e8e3dc" stroke="#c8c4be" strokeWidth="1.2"/>
        </svg>
      </div>
      <div className="folder-meta">
        <div className="folder-title">Projects</div>
        <div className="folder-sub">1 project — click to explore</div>
      </div>
    </div>
  )
}

function FinderModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const navigate = useNavigate()

  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', handler)
    return () => document.removeEventListener('keydown', handler)
  }, [onClose])

  return createPortal(
    <div
      className={`modal-backdrop${open ? ' open' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="finder-dialog-title"
      onClick={(e) => { if (e.target === e.currentTarget) onClose() }}
    >
      <div className="finder-window">
        <div className="finder-titlebar">
          <div className="finder-traffic">
            <div
              className="finder-dot red"
              role="button"
              tabIndex={0}
              aria-label="Close"
              onClick={onClose}
              onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') onClose() }}
            />
            <div className="finder-dot yellow" />
            <div className="finder-dot green" />
          </div>
          <div className="finder-title" id="finder-dialog-title">Projects</div>
        </div>
        <div className="finder-toolbar">
          <div className="finder-nav-group">
            <div className="finder-nav-btn">‹</div>
            <div className="finder-nav-btn">›</div>
          </div>
          <span className="finder-path">Mateus › Projects</span>
        </div>
        <div className="finder-body">
          <div className="finder-sidebar">
            <div className="finder-sidebar-section">Favorites</div>
            <div className="finder-sidebar-item active">
              <span className="finder-sidebar-icon">🏠</span> Home
            </div>
            <div className="finder-sidebar-item">
              <span className="finder-sidebar-icon">📁</span> Projects
            </div>
            <div className="finder-sidebar-gap" />
            <div className="finder-sidebar-section">Tags</div>
            <div className="finder-sidebar-item">
              <span className="finder-tag-dot finder-tag-dot--green" /> Web
            </div>
            <div className="finder-sidebar-item">
              <span className="finder-tag-dot finder-tag-dot--blue" /> Mobile
            </div>
            <div className="finder-sidebar-item">
              <span className="finder-tag-dot finder-tag-dot--orange" /> AI
            </div>
          </div>
          <div className="finder-content">
            <div className="finder-file-grid">
              <div
                className="finder-file"
                role="button"
                tabIndex={0}
                onClick={() => { onClose(); navigate('/project/discentia') }}
                onKeyDown={(e) => { if (e.key === 'Enter') { onClose(); navigate('/project/discentia') } }}
              >
                <svg className="finder-file-icon" viewBox="0 0 64 52" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    {/* Mac OS X Aqua blue folder gradients */}
                    <linearGradient id="ff-body" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#82bcfc"/>
                      <stop offset="52%" stopColor="#4494ec"/>
                      <stop offset="100%" stopColor="#1858cc"/>
                    </linearGradient>
                    <linearGradient id="ff-tab" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#9ecafc"/>
                      <stop offset="100%" stopColor="#6aaaf4"/>
                    </linearGradient>
                    <linearGradient id="ff-gloss" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="rgba(255,255,255,0.54)"/>
                      <stop offset="100%" stopColor="rgba(255,255,255,0)"/>
                    </linearGradient>
                    <clipPath id="ff-clip">
                      <path d="M2 12C2 9.79 3.79 8 6 8H24L28 14H58C60.21 14 62 15.79 62 18V46C62 48.21 60.21 50 58 50H6C3.79 50 2 48.21 2 46V12Z"/>
                    </clipPath>
                  </defs>
                  {/* Full folder body — blue gradient */}
                  <path d="M2 12C2 9.79 3.79 8 6 8H24L28 14H58C60.21 14 62 15.79 62 18V46C62 48.21 60.21 50 58 50H6C3.79 50 2 48.21 2 46V12Z" fill="url(#ff-body)" stroke="#1448b0" strokeWidth="0.8"/>
                  {/* Tab — lighter blue overlay */}
                  <path d="M2 14L2 12C2 9.79 3.79 8 6 8H24L28 14Z" fill="url(#ff-tab)"/>
                  {/* Gloss — white radial shine clipped to folder shape */}
                  <rect x="2" y="8" width="60" height="22" fill="url(#ff-gloss)" clipPath="url(#ff-clip)"/>
                  {/* Inner shadow — bottom edge depth */}
                  <path d="M3 46H61C61 47.5 59.5 49.3 58 49.3H6C4.5 49.3 3 47.5 3 46Z" fill="rgba(0,8,55,0.12)"/>
                </svg>
                <span className="finder-file-name">Discentia</span>
              </div>
            </div>
          </div>
        </div>
        <div className="finder-statusbar">1 item</div>
      </div>
    </div>,
    document.body
  )
}

function hexToRgb(hex: string): [number, number, number] {
  const n = parseInt(hex.replace('#', ''), 16)
  return [(n >> 16 & 255) / 255, (n >> 8 & 255) / 255, (n & 255) / 255]
}

function rgbToHex(rgb: [number, number, number]): string {
  return '#' + rgb.map(v => Math.round(v * 255).toString(16).padStart(2, '0')).join('')
}

interface TweakState {
  cellSize: number
  maxRadius: number
  pulseAmp: number
  pulseSpeed: number
  phaseX: number
  phaseY: number
  innerFade: number
  outerFade: number
  edgeSoft: number
  dotColorHex: string
  bgColorHex: string
  canvasSize: number
}

const DEFAULT_TWEAK: TweakState = {
  cellSize: DEFAULT_SHADER_CONFIG.cellSize,
  maxRadius: DEFAULT_SHADER_CONFIG.maxRadius,
  pulseAmp: DEFAULT_SHADER_CONFIG.pulseAmp,
  pulseSpeed: DEFAULT_SHADER_CONFIG.pulseSpeed,
  phaseX: DEFAULT_SHADER_CONFIG.phaseX,
  phaseY: DEFAULT_SHADER_CONFIG.phaseY,
  innerFade: DEFAULT_SHADER_CONFIG.innerFade,
  outerFade: DEFAULT_SHADER_CONFIG.outerFade,
  edgeSoft: DEFAULT_SHADER_CONFIG.edgeSoft,
  dotColorHex: rgbToHex(DEFAULT_SHADER_CONFIG.dotColor),
  bgColorHex: rgbToHex(DEFAULT_SHADER_CONFIG.bgColor),
  canvasSize: DEFAULT_SHADER_CONFIG.canvasSize,
}

function tweakToConfig(t: TweakState): ShaderConfig {
  return {
    cellSize: t.cellSize,
    maxRadius: t.maxRadius,
    pulseAmp: t.pulseAmp,
    pulseSpeed: t.pulseSpeed,
    phaseX: t.phaseX,
    phaseY: t.phaseY,
    innerFade: t.innerFade,
    outerFade: t.outerFade,
    edgeSoft: t.edgeSoft,
    dotColor: hexToRgb(t.dotColorHex),
    bgColor: hexToRgb(t.bgColorHex),
    canvasSize: t.canvasSize,
  }
}

function SliderRow({ label, value, min, max, step, onChange }: {
  label: string; value: number; min: number; max: number; step: number
  onChange: (v: number) => void
}) {
  return (
    <div className="tweak-row">
      <span className="tweak-label">{label}</span>
      <input
        className="tweak-slider"
        type="range" min={min} max={max} step={step} value={value}
        onChange={e => onChange(+e.target.value)}
      />
      <span className="tweak-val">{value}</span>
    </div>
  )
}

const RENDERER_PREVIEW_SIZE = 320

function ShaderTweakModal({ open, onClose, tweak, setTweak }: {
  open: boolean; onClose: () => void
  tweak: TweakState; setTweak: (t: TweakState) => void
}) {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', handler)
    return () => document.removeEventListener('keydown', handler)
  }, [onClose])

  const set = (patch: Partial<TweakState>) => setTweak({ ...tweak, ...patch })

  return createPortal(
    <div
      className={`modal-backdrop${open ? ' open' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="shader-dialog-title"
      onClick={e => { if (e.target === e.currentTarget) onClose() }}
    >
      <div className="tweak-dialog">
        {/* Back window: shader tweak options */}
        <div className="finder-window tweak-window">
          <div className="finder-titlebar">
            <div className="finder-traffic">
              <div
                className="finder-dot red"
                role="button"
                tabIndex={0}
                aria-label="Close"
                onClick={onClose}
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') onClose() }}
              />
              <div className="finder-dot yellow" />
              <div className="finder-dot green" />
            </div>
            <div className="finder-title" id="shader-dialog-title">Shader Tweaks</div>
          </div>

          <div className="tweak-controls">
            <div className="tweak-section">Dots</div>
            <SliderRow label="Cell size" value={tweak.cellSize} min={1} max={16} step={0.1} onChange={v => set({ cellSize: v })} />
            <SliderRow label="Max radius" value={tweak.maxRadius} min={0.1} max={1} step={0.01} onChange={v => set({ maxRadius: v })} />
            <SliderRow label="Edge soft" value={tweak.edgeSoft} min={0} max={4} step={0.05} onChange={v => set({ edgeSoft: v })} />

            <div className="tweak-section">Animation</div>
            <SliderRow label="Pulse amp" value={tweak.pulseAmp} min={0} max={1} step={0.01} onChange={v => set({ pulseAmp: v })} />
            <SliderRow label="Pulse speed" value={tweak.pulseSpeed} min={0} max={12} step={0.1} onChange={v => set({ pulseSpeed: v })} />
            <SliderRow label="Phase X" value={tweak.phaseX} min={0} max={0.3} step={0.005} onChange={v => set({ phaseX: v })} />
            <SliderRow label="Phase Y" value={tweak.phaseY} min={0} max={0.3} step={0.005} onChange={v => set({ phaseY: v })} />

            <div className="tweak-section">Falloff</div>
            <SliderRow label="Inner fade" value={tweak.innerFade} min={0} max={0.5} step={0.01} onChange={v => set({ innerFade: v })} />
            <SliderRow label="Outer fade" value={tweak.outerFade} min={0.05} max={1} step={0.01} onChange={v => set({ outerFade: v })} />

            <div className="tweak-section">Colors</div>
            <div className="tweak-row">
              <span className="tweak-label">Dot color</span>
              <input type="color" value={tweak.dotColorHex} onChange={e => set({ dotColorHex: e.target.value })} className="tweak-color" />
            </div>
            <div className="tweak-row">
              <span className="tweak-label">BG color</span>
              <input type="color" value={tweak.bgColorHex} onChange={e => set({ bgColorHex: e.target.value })} className="tweak-color" />
            </div>

            <div className="tweak-section">Size</div>
            <SliderRow label="Canvas px" value={tweak.canvasSize} min={20} max={120} step={1} onChange={v => set({ canvasSize: v })} />

            <div className="tweak-reset-row">
              <button className="tweak-reset" onClick={() => setTweak(DEFAULT_TWEAK)}>Reset to defaults</button>
            </div>
          </div>
        </div>

        {/* Front window: live shader renderer, QuickTime style */}
        <div className="finder-window renderer-window">
          <div className="finder-titlebar renderer-titlebar">
            <div className="finder-traffic">
              <div className="finder-dot red" />
              <div className="finder-dot yellow" />
              <div className="finder-dot green" />
            </div>
            <div className="finder-title">Live Preview</div>
          </div>

          <div className="renderer-body">
            <RippleAvatar
              alt="live shader preview"
              config={{ ...tweakToConfig(tweak), canvasSize: RENDERER_PREVIEW_SIZE }}
            />
          </div>

          <div className="qt-controls">
            <button className="qt-btn qt-vol-btn" aria-label="Volume">
              <svg width="12" height="10" viewBox="0 0 12 10" fill="currentColor">
                <path d="M0 3.5v3h2.5L6 9V1L2.5 3.5H0zm8.5 1.5c0-1.1-.6-2-1.5-2.5v5c.9-.5 1.5-1.4 1.5-2.5z"/>
              </svg>
            </button>
            <div className="qt-playback-group">
              <button className="qt-btn qt-step-btn" aria-label="Step back">
                <svg width="9" height="9" viewBox="0 0 9 9" fill="currentColor">
                  <rect x="0" y="0" width="2" height="9"/>
                  <polygon points="9,0 2,4.5 9,9"/>
                </svg>
              </button>
              <button className="qt-btn qt-play-btn" aria-label="Play">
                <svg width="8" height="10" viewBox="0 0 8 10" fill="currentColor">
                  <polygon points="0,0 8,5 0,10"/>
                </svg>
              </button>
              <button className="qt-btn qt-step-btn" aria-label="Step forward">
                <svg width="9" height="9" viewBox="0 0 9 9" fill="currentColor">
                  <rect x="7" y="0" width="2" height="9"/>
                  <polygon points="0,0 7,4.5 0,9"/>
                </svg>
              </button>
            </div>
            <div className="qt-scrubber">
              <div className="qt-track">
                <div className="qt-fill" />
                <div className="qt-thumb" />
              </div>
            </div>
            <div className="qt-vol-group">
              <button className="qt-btn qt-vol-min" aria-label="Volume down">
                <svg width="8" height="8" viewBox="0 0 8 8" fill="currentColor">
                  <path d="M0 2.5v3h1.8L4 7V1L1.8 2.5H0zm5.5 1.5c0-.8-.4-1.4-1-1.8v3.6c.6-.4 1-1 1-1.8z"/>
                </svg>
              </button>
              <button className="qt-btn qt-vol-max" aria-label="Volume up">
                <svg width="10" height="10" viewBox="0 0 10 10" fill="currentColor">
                  <path d="M0 3.5v3h2L5 9V1L2 3.5H0zm6 1.5c0-1-.5-1.9-1.3-2.4v4.8C5.5 6.9 6 6 6 5zm1.5-3.5C8.5 2.5 9.5 3.7 9.5 5S8.5 7.5 7.5 8.5"/>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body
  )
}

export default function Index() {
  const [modalOpen, setModalOpen] = useState(false)
  const [tweakOpen, setTweakOpen] = useState(false)
  const [tweak, setTweak] = useState<TweakState>(DEFAULT_TWEAK)
  const containerRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const reveals = containerRef.current?.querySelectorAll<HTMLElement>('.reveal') ?? []
    if (!('IntersectionObserver' in window)) {
      reveals.forEach((el) => el.classList.add('visible'))
      return
    }

    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('visible')
          observer.unobserve(e.target)
        }
      }),
      { threshold: 0.05, rootMargin: '0px 0px -20px 0px' }
    )

    reveals.forEach((el, i) => {
      el.style.transitionDelay = `${i * 70}ms`
      observer.observe(el)
    })

    setTimeout(() => reveals.forEach((el) => { if (!el.classList.contains('visible')) el.classList.add('visible') }), 800)
    return () => observer.disconnect()
  }, [])

  return (
    <main className="page" ref={containerRef}>
      <div className="header reveal">
        <button
          className="avatar-tweak-btn"
          title="Tweak shader"
          onClick={() => setTweakOpen(true)}
          aria-label="Open shader tweaks"
        >
          <RippleAvatar alt="Mateus Werneck" className="avatar" config={tweakToConfig(tweak)} />
        </button>
        <div>
          <h1 className="header-name">Mateus Werneck</h1>
          <div className="header-role">Fullstack &amp; Mobile Engineer</div>
        </div>
      </div>

      <div className="bio reveal">
        <p>
          I build useful and beautiful things — focused on mobile app development and crafting
          interfaces that feel right. I care about the details: how something looks, how it
          behaves, how it feels.
        </p>
        <p>
          Currently exploring the intersection of native mobile and modern web stacks, with a
          particular interest in local-first apps and AI-assisted experiences.
        </p>
      </div>

      <section className="index-section reveal">
        <FolderWidget onClick={() => setModalOpen(true)} />
      </section>

      <FinderModal open={modalOpen} onClose={() => setModalOpen(false)} />
      <ShaderTweakModal open={tweakOpen} onClose={() => setTweakOpen(false)} tweak={tweak} setTweak={setTweak} />

      <section className="index-section reveal">
        <h2 className="section-label">Find me</h2>
        <p style={{ fontSize: 14, color: 'var(--site-muted)', lineHeight: 1.7 }}>
          Find me on{' '}
          <a className="inline-link" href="https://github.com/Mwrnk" target="_blank" rel="noopener noreferrer">GitHub</a>,{' '}
          <a className="inline-link" href="https://www.linkedin.com/in/mateuswerneck/" target="_blank" rel="noopener noreferrer">LinkedIn</a>,
          {' '}or reach me by{' '}
          <a className="inline-link" href="mailto:mateuswerneckelizeu@gmail.com">email</a>.
        </p>
      </section>

      <section className="index-section reveal">
        <h2 className="section-label">Work</h2>
        <div className="bento">
          <div className="bento-cell tall">
            <div className="bento-placeholder"><span className="bento-placeholder-label">component</span></div>
            <span className="bento-cell-label">—</span>
          </div>
          <div className="bento-cell tall">
            <div className="bento-placeholder"><span className="bento-placeholder-label">component</span></div>
            <span className="bento-cell-label">—</span>
          </div>
          <div className="bento-cell wide">
            <div className="bento-placeholder"><span className="bento-placeholder-label">component</span></div>
            <span className="bento-cell-label">—</span>
          </div>
          <div className="bento-cell">
            <div className="bento-placeholder"><span className="bento-placeholder-label">component</span></div>
            <span className="bento-cell-label">—</span>
          </div>
          <div className="bento-cell">
            <div className="bento-placeholder"><span className="bento-placeholder-label">component</span></div>
            <span className="bento-cell-label">—</span>
          </div>
        </div>
      </section>

      <footer className="site-footer reveal">
        <span>Updated April 2026</span>
        <div className="footer-clock-group">
          <DotmSquare1 size={20} dotSize={3} />
          <WorldClock />
        </div>
      </footer>
    </main>
  )
}
