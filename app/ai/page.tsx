import type { Metadata } from 'next'
import { Examples } from './examples'
import styles from './services.module.css'

const title = 'AI and automation for small businesses in Bengaluru'
const description =
  'Try a catering quote, a design enquiry and a property report. Tell Ryan Dsouza which part of your work you would like to automate.'
export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/ai' },
  openGraph: { title, description, url: '/ai', type: 'website' },
}

const contact =
  'https://wa.me/918867195727?text=' +
  encodeURIComponent(
    'Hi Ryan, I tried your automation examples. The task my team keeps repeating is ',
  )

export default function Services() {
  return (
    <article className={styles.page}>
      <header>
        <p className={styles.label}>AI &amp; automation · Bengaluru</p>
        <h1>
          What do you keep doing <em>by hand?</em>
        </h1>
        <p>
          I’m Ryan Dsouza, a Senior Data Scientist. I’ve worked in AI since
          2018. I build tools that turn customer messages, spreadsheets and site
          notes into quotes, replies and reports your team can check.
        </p>
        <a className={styles.contact} href={contact}>
          Tell me about a task on WhatsApp <span aria-hidden>↗</span>
        </a>
      </header>
      <Examples />
      <section className={styles.next}>
        <h2>Bring me one example.</h2>
        <p>
          What did you receive, what did you have to do, and what did you send
          back? Use made-up names and numbers. I’ll suggest which steps could be
          automated and where a person should review the result.
        </p>
        <p>
          If it looks useful, we can agree on a small paid pilot with a clear
          price and a way to measure the time saved.
        </p>
        <a className={styles.contact} href={contact}>
          Start a WhatsApp conversation <span aria-hidden>↗</span>
        </a>
        <p className={styles.work}>
          Some of my work includes{' '}
          <a href="https://github.com/DecentMakeover/tally-open-source">
            Bahi, an accounting tool for Indian businesses
          </a>
          , and{' '}
          <a href="/blog/konkani">a language model for Mangalorean Konkani</a>.
        </p>
      </section>
    </article>
  )
}
