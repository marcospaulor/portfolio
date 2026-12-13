'use client'

import { useEffect, useState } from 'react'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { LuArrowUp, LuArrowUpRight, LuMail } from 'react-icons/lu'
import { Header } from '@/components/header'
import { Projects } from '@/components/projects'
import { copy, profile, repositories, type Language } from './content'

function SocialLinks() {
  return (
    <div className="social">
      <a aria-label="GitHub" href={profile.github}>
        <FaGithub />
      </a>
      <a aria-label="LinkedIn" href={profile.linkedin}>
        <FaLinkedin />
      </a>
      <a aria-label="E-mail" href={'mailto:' + profile.email}>
        <LuMail />
      </a>
    </div>
  )
}

export default function Home() {
  const [language, setLanguage] = useState<Language>('pt')
  const t = copy[language]
  useEffect(() => {
    if (localStorage.getItem('language') === 'en') setLanguage('en')
  }, [])
  useEffect(() => {
    document.documentElement.lang = language === 'pt' ? 'pt-BR' : 'en'
    document.title = 'Marcos Paulo Rodrigues | ' + t.role
  }, [language, t.role])
  return (
    <>
      <Header
        language={language}
        onLanguage={(lang) => {
          setLanguage(lang)
          localStorage.setItem('language', lang)
        }}
      />
      <main>
        <h1 className="sr-only">Marcos Paulo Rodrigues — {t.role}</h1>
        <Projects language={language} />
        <div className="wrap">
          <section id="work" className="details">
            <div>
              <h2>{t.workTitle}</h2>
              <div className="employer">
                <a
                  href={profile.employerUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {profile.employer}
                  <LuArrowUpRight aria-hidden />
                </a>
                <p>{t.jobTitle}</p>
              </div>
            </div>
            <div>
              <p className="work-intro">{t.workplace}</p>
              {t.work.map(({ title, description, contribution }) => (
                <article key={title}>
                  <h3>{title}</h3>
                  <p>{description}</p>
                  <p>{contribution}</p>
                </article>
              ))}
            </div>
          </section>
          <section id="about" className="details">
            <h2>{t.about}</h2>
            <div>
              {t.bio.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
          </section>
          <section id="github" className="details">
            <h2>{t.repositories}</h2>
            <ul>
              {repositories.map((repo) => (
                <li key={repo.slug}>
                  <a
                    href={`${profile.github}/${repo.slug}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>
                      {repo[language]}
                      <small>{repo.stack}</small>
                    </span>
                    <LuArrowUpRight aria-hidden />
                  </a>
                </li>
              ))}
            </ul>
          </section>
          <section id="skills" className="details">
            <h2>{t.nav.skills}</h2>
            <dl>
              {[
                [
                  'Front-end & mobile',
                  'TypeScript, React, Next.js, Tailwind CSS, Flutter',
                ],
                ['Back-end', 'Node.js, NestJS, Elysia, Java, Python, Firebase'],
                [
                  language === 'pt' ? 'Dados' : 'Data',
                  'SQL, MySQL, PostgreSQL, MongoDB',
                ],
                [
                  language === 'pt'
                    ? 'Processamento assíncrono'
                    : 'Async processing',
                  language === 'pt'
                    ? 'Filas com Amazon SQS, tarefas agendadas e processamento de arquivos'
                    : 'Amazon SQS queues, scheduled jobs and file processing',
                ],
                [
                  language === 'pt'
                    ? 'Infraestrutura e qualidade'
                    : 'Infrastructure and quality',
                  'Docker, AWS, Supabase, Jest, Sentry',
                ],
                [
                  t.other,
                  language === 'pt'
                    ? 'Inteligência artificial, metodologias ágeis'
                    : 'Artificial intelligence, agile methodologies',
                ],
              ].map(([name, list]) => (
                <div key={name}>
                  <dt>{name}</dt>
                  <dd>{list}</dd>
                </div>
              ))}
            </dl>
          </section>
          <section id="contact">
            <h2>{t.talk}</h2>
            <a className="text-link" href={'mailto:' + profile.email}>
              {profile.email}
            </a>
            <SocialLinks />
          </section>
        </div>
      </main>
      <footer className="wrap">
        © {new Date().getFullYear()} Marcos Paulo Rodrigues
        <a href="#projects" aria-label={t.top}>
          <LuArrowUp />
        </a>
      </footer>
    </>
  )
}
