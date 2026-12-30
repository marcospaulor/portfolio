import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import {
  LuArrowLeft,
  LuArrowRight,
  LuArrowUpRight,
  LuLock,
  LuPause,
  LuPlay,
  LuMaximize2,
  LuChevronLeft,
  LuChevronRight,
  LuRotateCw,
} from 'react-icons/lu'
import { copy, profile, projects, type Language } from '@/app/content'

function artwork(id: (typeof projects)[number]['id']) {
  if (id === 'mobile') return '/ufcat-home.webp'
  if (id === 'menu') return '/ru-menu.webp'
  return '/' + id + '.webp'
}

function ParalaxeVideo({ language }: { language: Language }) {
  const ref = useRef<HTMLVideoElement>(null)
  const manualPause = useRef(false)
  const [playing, setPlaying] = useState(false)
  const pt = language === 'pt'

  useEffect(() => {
    const video = ref.current!
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    let visible = false
    function sync() {
      if (
        !visible ||
        document.hidden ||
        reduced.matches ||
        manualPause.current
      ) {
        video.pause()
      } else {
        video.play().catch(() => {})
      }
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      sync()
    })
    observer.observe(video)
    document.addEventListener('visibilitychange', sync)
    reduced.addEventListener('change', sync)
    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', sync)
      reduced.removeEventListener('change', sync)
    }
  }, [])

  return (
    <button
      type="button"
      className="sky-player"
      aria-label={
        playing
          ? pt
            ? 'Pausar vídeo'
            : 'Pause video'
          : pt
            ? 'Reproduzir vídeo'
            : 'Play video'
      }
      onClick={() => {
        const video = ref.current!
        manualPause.current = !video.paused
        if (video.paused) video.play().catch(() => {})
        else video.pause()
      }}
    >
      <video
        ref={ref}
        src="/paralaxe-3d.mp4"
        poster="/paralaxe.webp"
        muted
        loop
        playsInline
        preload="metadata"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <span aria-hidden>{playing ? <LuPause /> : <LuPlay />}</span>
    </button>
  )
}

export function Projects({ language }: { language: Language }) {
  const [index, setIndex] = useState(0)
  const touch = useRef([0, 0])
  const t = copy[language]
  const project = projects[index]
  const { name, summary, category } = project[language]
  const move = (delta: number) =>
    setIndex((i) => (i + delta + projects.length) % projects.length)
  return (
    <section
      id="projects"
      aria-label={t.nav.projects}
      onKeyDown={(event) => {
        if (event.key === 'ArrowRight') move(1)
        if (event.key === 'ArrowLeft') move(-1)
      }}
      onTouchStart={(e) => {
        touch.current = [e.touches[0].clientX, e.touches[0].clientY]
      }}
      onTouchEnd={(e) => {
        const dx = e.changedTouches[0].clientX - touch.current[0]
        const dy = e.changedTouches[0].clientY - touch.current[1]
        if (Math.abs(dx) > Math.max(55, Math.abs(dy) * 1.5))
          move(dx < 0 ? 1 : -1)
      }}
    >
      <div className="backdrop">
        {projects.map(({ id }) =>
          id === 'paralaxe' ? null : (
            <div
              key={id}
              className={`frame ${id} ${project.id === id ? 'selected' : ''}`}
              aria-hidden={project.id !== id}
            >
              {id === 'mobile' ? (
                <>
                  <div className="phone lunch">
                    <Image
                      src="/lunch.webp"
                      width={760}
                      height={1566}
                      unoptimized
                      alt=""
                    />
                  </div>
                  <div className="phone app">
                    <Image
                      src={artwork(id)}
                      width={840}
                      height={1724}
                      unoptimized
                      alt=""
                    />
                  </div>
                </>
              ) : id === 'finance' ? (
                <>
                  <Image
                    src={artwork(id)}
                    width={1680}
                    height={1050}
                    unoptimized
                    alt={
                      language === 'pt'
                        ? 'Visão geral da carteira fictícia, com patrimônio e gráfico de desempenho comparado ao CDI e ao Ibovespa'
                        : 'Overview of the fictional portfolio, with its total value and a performance chart against the CDI rate and the Ibovespa index'
                    }
                  />
                  <div className="phone dividends">
                    <Image
                      src="/finance-dividends.webp"
                      width={770}
                      height={1608}
                      unoptimized
                      alt={
                        language === 'pt'
                          ? 'Tela de dividendos no celular, com total recebido, número de pagamentos e média por pagamento'
                          : 'Dividends screen on a phone, with the total received, number of payments and average payment'
                      }
                    />
                  </div>
                </>
              ) : id === 'menu' ? (
                <Image
                  src={artwork(id)}
                  alt=""
                  width={1680}
                  height={1050}
                  unoptimized
                />
              ) : (
                <Image src={artwork(id)} alt="" fill unoptimized />
              )}
            </div>
          ),
        )}
      </div>
      <div className="wrap showcase">
        <div className="presentation" aria-live="polite" aria-atomic="true">
          <div key={project.id} className="story">
            <p className="category">{category}</p>
            <h2>{name}</h2>
            <p className="summary">{summary}</p>
            <ul>
              {project.stack.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
            <a
              className="primary"
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              {project.url.startsWith(profile.github) ? t.github : t.site}
              <LuArrowUpRight aria-hidden />
            </a>
            {project.id === 'paralaxe' && (
              <>
                <a
                  className="video-link"
                  href="/paralaxe-3d.mp4"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <LuMaximize2 aria-hidden />
                  {language === 'pt' ? 'Ampliar vídeo' : 'Expand video'}
                </a>
                <p className="photo-credit">
                  <a
                    href="/paralaxe-original.jpg"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {language === 'pt' ? 'Foto original' : 'Original photo'}
                  </a>{' '}
                  <a href="https://www.eso.org/public/images/uhd_beletsky_alma_04/">
                    ESO/Y. Beletsky
                  </a>{' '}
                  (
                  <a href="https://creativecommons.org/licenses/by/4.0/">
                    CC BY 4.0
                  </a>
                  )
                </p>
              </>
            )}
          </div>
          {project.id === 'paralaxe' && (
            <div className="comparison">
              <a
                className="sky-photo phone"
                href="/paralaxe-original.jpg"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Image
                  src="/paralaxe-original.jpg"
                  width={1280}
                  height={853}
                  sizes="(max-width: 800px) 35vw, 22vw"
                  preload
                  alt={
                    language === 'pt'
                      ? 'Via Láctea sobre o deserto do Atacama'
                      : 'Milky Way over the Atacama Desert'
                  }
                />
                <span>
                  {language === 'pt' ? 'Foto original' : 'Original photo'}
                </span>
              </a>
              <div className="sky-browser">
                <div className="browser-bar" aria-hidden="true">
                  <i />
                  <LuChevronLeft />
                  <LuChevronRight />
                  <span>
                    <LuLock />
                    marcospaulor.github.io/paralaxe/
                  </span>
                  <LuRotateCw />
                </div>
                <ParalaxeVideo language={language} />
              </div>
            </div>
          )}
        </div>
        <div className="controls">
          <div className="step">
            <button aria-label={t.prev} onClick={() => move(-1)}>
              <LuArrowLeft />
            </button>
            <button aria-label={t.next} onClick={() => move(1)}>
              <LuArrowRight />
            </button>
            <span>0{index + 1}</span>
            <i />0{projects.length}
          </div>
          <div className="strip">
            {projects.map((item, i) => (
              <button
                key={item.id}
                aria-label={item[language].name}
                aria-pressed={i === index}
                onClick={() => setIndex(i)}
              >
                <Image src={artwork(item.id)} fill sizes="128px" alt="" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
