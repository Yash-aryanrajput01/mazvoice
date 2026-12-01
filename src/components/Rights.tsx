import { ArrowUpRight, AudioLines, BookOpen, ClipboardList, Headphones, Landmark, Newspaper, Scale } from 'lucide-react'
import { guides, localize, sectionIds, sections, type Section } from '../content/rights'
import type { Language } from '../utils/wages'
import { ReadAloud } from './ReadAloud'

const icons = {
  'help-desk': Headphones,
  'labour-law': Scale,
  'how-to': ClipboardList,
  'employees-news': Newspaper,
  'rti-act': Landmark,
  about: BookOpen,
}

export function SiteNavigation({ active, lang, open, onNavigate }: {
  active: Section, lang: Language, open: boolean, onNavigate: (section: Section) => void,
}) {
  return <nav id="site-navigation" className="siteNav" data-open={open} aria-label={localize(['Main navigation', 'मुख्य नेविगेशन', 'Main navigation'], lang)}>
    <div className="wrap siteNavLinks">
      {sectionIds.map(section => (
        <a key={section} href={'#' + section} aria-current={active === section ? 'page' : undefined}
          onClick={event => {
            if (!event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) onNavigate(section)
          }}>
          {localize(sections[section], lang)}
        </a>
      ))}
    </div>
  </nav>
}

export function Rights({ section, lang }: { section: Exclude<Section, 'home'>, lang: Language }) {
  const guide = guides[section]
  const Icon = icons[section]
  const tr = (english: string, hindi: string, hinglish: string) => localize([english, hindi, hinglish], lang)
  const title = localize(guide.title, lang)
  const intro = localize(guide.intro, lang)
  const note = guide.note && localize(guide.note, lang)
  const related = section === 'how-to' || section === 'about'
    ? 'home' : section === 'employees-news' ? 'labour-law' : 'how-to'
  return <article className="rightsPage" aria-labelledby="rights-title">
    <header className="rightsHero">
      <div>
        <span className="rightsEyebrow"><Icon size={19} aria-hidden />{localize(sections[section], lang)}</span>
        <h1 id="rights-title">{title}</h1>
        <p>{intro}</p>
      </div>
      <ReadAloud lang={lang} t={tr} clip={`guide-${section}`} labelled />
    </header>
    <div className="rightsGrid">
      {guide.topics.map(topic => (
        <section className="rightsTopic card" key={topic.title[0]}>
          {topic.date && <time dateTime={topic.date}>
            {new Intl.DateTimeFormat(lang === 'हिन्दी' ? 'hi-IN' : 'en-IN', {
              day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC',
            }).format(new Date(topic.date))}
          </time>}
          <h2>{localize(topic.title, lang)}</h2>
          <p>{localize(topic.body, lang)}</p>
          {topic.link && <a className="sourceLink" href={topic.link.href} target="_blank" rel="noreferrer">
            {localize(topic.link.label, lang)} <ArrowUpRight size={16} aria-hidden />
          </a>}
        </section>
      ))}
    </div>
    {note && <p className="rightsNote">{note}</p>}
    <div className="actions">
      <a className="secondary rightsNext" href={'#' + related}>
        {related === 'home' && <AudioLines size={17} aria-hidden />}
        {related === 'home' ? tr('Open wage assistant', 'मज़दूरी सहायक खोलें', 'Wage assistant kholein') : localize(sections[related], lang)}
      </a>
    </div>
  </article>
}

