import Image from 'next/image'
import { useRef, useState } from 'react'
import { LuArrowLeft, LuArrowRight, LuArrowUpRight } from 'react-icons/lu'
import { copy, projects, type Language } from '@/app/content'

function artwork(id: (typeof projects)[number]['id']) {
  if (id === 'mobile') return '/ufcat-home.webp'
  if (id === 'menu') return '/ru-menu.webp'
  return '/' + id + '.webp'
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
      <div className="backdrop" aria-hidden>
        {projects.map(({ id }, i) => (
          <div
            key={id}
            className={`frame ${id} ${index === i ? 'selected' : ''}`}
          >
            {id === 'mobile' ? (
              <>
                <div className="phone lunch">
                  <Image
                    src="/lunch.webp"
                    width={760}
                    height={1566}
                    priority
                    unoptimized
                    alt=""
                  />
                </div>
                <div className="phone app">
                  <Image
                    src={artwork(id)}
                    width={840}
                    height={1724}
                    priority
                    unoptimized
                    alt=""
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
        ))}
      </div>
      <div className="wrap showcase">
        <div aria-live="polite" aria-atomic="true">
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
              {project.id === 'essence' ? t.site : t.github}
              <LuArrowUpRight aria-hidden />
            </a>
          </div>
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
