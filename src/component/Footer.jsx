
const quickLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Services", href: "#services" },
  { name: "Contact", href: "#contact" },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-red-900 px-5 pb-6 pt-14 text-white">
      <div className="mx-auto max-w-7xl">

        {/* Footer Main Content */}
        <div className="grid gap-10 border-b border-white/10 pb-10 sm:grid-cols-2 lg:grid-cols-3">

          {/* Brand */}
          <div>
            <a
              href="#home"
              className="text-3xl font-extrabold text-white"
            >
              Adil<span className="text-green-100">.</span>
            </a>

            <p className="mt-5 max-w-sm leading-7 text-gray-400">
              Software developer building modern, responsive,
              and user-friendly web applications with React.js,
              Next.js, and Tailwind CSS.
            </p>

            <a
              href="#contact"
              className="mt-6 inline-flex items-center gap-2 text-gray-900 rounded-lg bg-gray-100 px-5 py-3 font-semibold transition hover:bg-gray-300"
            >
              Let's Work Together <span>→</span>
            </a>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold">Quick Links</h3>

            <ul className="mt-5 space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-gray-400 transition hover:pl-2 hover:text-green-400"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-bold">Contact Information</h3>

            <div className="mt-5 space-y-4 text-gray-400">
              <p>
                <span className="mr-2"></span>
                your-email@example.com
              </p>

              <p>
                <span className="mr-2"></span>
                Software Developer
              </p>

              <p>
                <span className="mr-2"></span>
                Pakistan
              </p>
            </div>

            {/* Social Links */}
            <div className="mt-6 flex gap-3">
              <a
                href="https://github.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="flex h-11 w-11 items-center justify-center rounded-lg border border-white/15 font-bold transition hover:border-gray-400 hover:bg-orange-900"
              >
                GH
              </a>

              <a
                href="https://linkedin.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-11 w-11 items-center justify-center rounded-lg border border-white/15 font-bold transition hover:border-gray-500 hover:bg-orange-900"
              >
                in
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="flex flex-col items-center justify-between gap-4 pt-6 text-center text-sm text-gray-300 sm:flex-row">
          <p>
            © {year} Muhammad Adil. All rights reserved.
          </p>

          <a
            href="#home"
            className="font-medium  transition "
          >
            Back to Top ↑
          </a>
        </div>
      </div>
    </footer>
  )
}
