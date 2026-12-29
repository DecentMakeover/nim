'use client'
import { usePathname } from 'next/navigation'
import { LINKS, SITE_LINKS } from './links'

const SERVICE_LINKS = [
  { label: 'LinkedIn', href: LINKS.linkedin },
  { label: 'GitHub', href: 'https://github.com/DecentMakeover' },
  { label: 'Email Ryan', href: 'mailto:decentmakeover13@gmail.com' },
]

export function Footer() {
  const path = usePathname()
  if (path === '/') return null
  const links = path === '/ai' ? SERVICE_LINKS : SITE_LINKS

  return (
    <footer className="border-hairline mt-28 border-t py-10">
      <ul className="text-gray flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm">
        {links.map((l) => (
          <li key={l.label}>
            <a
              href={l.href}
              target="_blank"
              rel="noreferrer"
              className="hover:text-terracotta transition-colors"
            >
              {l.label}
            </a>
          </li>
        ))}
      </ul>
    </footer>
  )
}
