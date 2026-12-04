
import { useState } from 'react'

export default function Navebar() {
  const [menuOpen, setMenuOpen] = useState(false)

  const links = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ]

  return (
    <nav className="sticky top-0 z-50 border-b border-gray-200 bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">

       <div className="flex text-bold">
        <img src="public/adil2.jpg" className="w-12 h-12 rounded-full mx-2 border-2 border-orange-800" alt="" />
        <div>
            <h1><b>Portfolio</b></h1>
            <p className="text-orange-800"><b>Web developer.</b></p>
        </div>
       </div>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-gray-700 transition hover:text-orange-700 hover:underline"
            >
              {link.name}
            </a>
          ))}

          <a
            href="#contact"
            className="rounded-lg bg-orange-800 px-4 py-3 text-sm font-semibold text-white transition hover:bg-orange-500"
          >
            Hire Me
          </a>
        </div>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="rounded-lg border border-gray-200 px-3 py-2 text-gray-800 md:hidden"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? '✕' : '☰'}
        </button>
      </div>

      {menuOpen && (
        <div className="flex flex-col gap-4 border-t border-gray-100 bg-white px-5 py-5 md:hidden">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="font-medium text-gray-700 hover:text-orange-700"
            >
              {link.name}
            </a>
          ))}

          <a
            href="#contact"
            onClick={() => setMenuOpen(false)}
            className="rounded-lg bg-orange-800 px-4 py-3 text-center font-semibold text-white"
          >
            Hire Me
          </a>
        </div>
      )}
    </nav>
  )
}
