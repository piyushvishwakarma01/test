import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Menu, X } from 'lucide-react'

const navLinks = [
  { label: 'For Creators', href: '#creators' },
  { label: 'For Brands', href: '#brands' },
  { label: 'How it Works', href: '#how-it-works' },
  { label: 'Sign Up', href: '#signup' },
]

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileOpen, setIsMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav
      id="navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/80 backdrop-blur-xl shadow-sm'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-[1600px] mx-auto px-6 md:px-10 lg:px-[160px]">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <span className="font-heading font-semibold text-2xl text-black">
              Inflioo
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-[46px]">
            <div className="flex items-center gap-[46px]">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="nav-link text-black font-medium text-xl"
                >
                  {link.label}
                </a>
              ))}
            </div>
            <div className="ml-[40px]">
              <Link
                to="/get-started"
                className="inline-flex items-center justify-center gap-2.5 px-[22px] py-2.5 bg-purple text-white font-semibold text-xl rounded-[30px] hover:bg-purple/90 transition-all duration-300 hover:shadow-lg hover:shadow-purple/30"
              >
                Get Started
              </Link>
            </div>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="lg:hidden p-2 text-black"
            onClick={() => setIsMobileOpen(!isMobileOpen)}
            aria-label="Toggle menu"
          >
            {isMobileOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Nav */}
        {isMobileOpen && (
          <div className="lg:hidden pb-6 animate-fade-in-up">
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-black font-medium text-lg py-2 hover:text-purple transition-colors"
                  onClick={() => setIsMobileOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              <Link
                to="/get-started"
                className="inline-flex items-center justify-center px-6 py-3 bg-purple text-white font-semibold text-lg rounded-[30px] mt-2"
                onClick={() => setIsMobileOpen(false)}
              >
                Get Started
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}

export default Navbar
