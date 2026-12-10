import { useEffect, useRef, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { assets } from '../assets/assets'
import {
  ChevronDown,
  LayoutDashboard,
  LogOut,
  Menu,
  Package,
  PackagePlus,
  Settings,
  ShoppingBag,
  User,
  X,
} from './icons'

const navItems = [
  { label: 'Dashboard', to: '/', icon: LayoutDashboard, end: true },
  { label: 'Add Products', to: '/add', icon: PackagePlus },
  { label: 'Product List', to: '/list', icon: Package },
  { label: 'Orders', to: '/orders', icon: ShoppingBag },
]

const profileActions = [
  { label: 'Profile', icon: User },
  { label: 'Settings', icon: Settings },
  { label: 'Logout', icon: LogOut, tone: 'clay' },
]

// UI placeholder only — real admin details can replace this when auth is wired up.
const adminProfile = { name: 'Admin' }

const desktopLinkClass = ({ isActive }) =>
  `group flex items-center gap-2 rounded-full px-3 py-2 text-[13px] font-medium tracking-[0.01em] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage/35 focus-visible:ring-offset-2 focus-visible:ring-offset-cream lg:px-3.5 ${
    isActive
      ? 'bg-sage/15 text-brown'
      : 'text-brown/65 hover:bg-sage/10 hover:text-brown'
  }`

const mobileLinkClass = ({ isActive }) =>
  `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage/35 ${
    isActive
      ? 'bg-sage/15 text-brown'
      : 'text-brown/70 hover:bg-sage/10 hover:text-brown'
  }`

const Navbar = ({setToken}) => {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const profileRef = useRef(null)

  const closeMenus = () => {
    setMobileOpen(false)
    setProfileOpen(false)
  }

  const handleLogout = () => {
    localStorage.removeItem('adminToken')
    sessionStorage.removeItem('adminToken')
    closeMenus()
    setToken('')
  }

  useEffect(() => {
    const closeOnOutsidePointer = (event) => {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setProfileOpen(false)
      }
    }

    const closeOnEscape = (event) => {
      if (event.key !== 'Escape') return
      setMobileOpen(false)
      setProfileOpen(false)
    }

    document.addEventListener('pointerdown', closeOnOutsidePointer)
    document.addEventListener('keydown', closeOnEscape)

    return () => {
      document.removeEventListener('pointerdown', closeOnOutsidePointer)
      document.removeEventListener('keydown', closeOnEscape)
    }
  }, [])

  return (
    <header className='sticky top-0 z-50 border-b border-sand/80 bg-cream/95 shadow-[0_18px_38px_-34px_rgba(61,47,36,0.5)] backdrop-blur-md'>
      <div className='mx-auto grid h-16 w-full max-w-360 grid-cols-[auto_1fr_auto] items-center gap-3 px-4 sm:h-18 sm:px-6 lg:px-10'>
        <Link
          to='/'
          onClick={closeMenus}
          aria-label='Aryabhumi admin dashboard'
          className='group flex min-w-0 items-center gap-2.5 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage/35 focus-visible:ring-offset-4 focus-visible:ring-offset-cream sm:gap-3'
        >
          <img
            src={assets.logo}
            alt='Aryabhumi'
            className='h-10 w-auto shrink-0 object-contain transition-transform duration-300 ease-out group-hover:scale-[1.03] sm:h-11'
          />
          <span
            aria-hidden='true'
            className='hidden h-8 w-px shrink-0 bg-sand/90 sm:block'
          />
          <span className='flex min-w-0 flex-col leading-none'>
            <span className='truncate font-serif text-base font-semibold tracking-[0.01em] text-brown sm:text-lg'>
              Aryabhumi
            </span>
            <span className='mt-1 text-[9px] font-semibold uppercase tracking-[0.22em] text-sage-deep sm:text-[10px]'>
              Admin Panel
            </span>
          </span>
        </Link>

        <nav
          aria-label='Admin navigation'
          className='hidden items-center gap-0.5 justify-self-center md:flex lg:gap-1'
        >
          {navItems.map(({ label, to, icon: Icon, end }) => (
            <NavLink key={to} to={to} end={end} className={desktopLinkClass}>
              {({ isActive }) => (
                <>
                  <Icon
                    size={17}
                    strokeWidth={1.8}
                    className={
                      isActive
                        ? 'text-sage-deep'
                        : 'text-brown/40 transition-colors duration-200 group-hover:text-sage-deep'
                    }
                  />
                  <span>{label}</span>
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className='flex justify-self-end'>
          <div ref={profileRef} className='relative hidden md:block'>
            <button
              type='button'
              onClick={() => setProfileOpen((open) => !open)}
              aria-haspopup='menu'
              aria-expanded={profileOpen}
              aria-controls='admin-profile-menu'
              className='group flex items-center gap-2 rounded-full border border-sand/80 bg-white/60 py-1 pl-1 pr-2.5 transition-colors duration-200 hover:border-sage/30 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage/35 focus-visible:ring-offset-2 focus-visible:ring-offset-cream'
            >
              <span className='flex h-8 w-8 items-center justify-center rounded-full bg-sage/15 text-sage-deep ring-1 ring-inset ring-sage/20'>
                <User size={15} strokeWidth={1.8} />
              </span>
              <span className='text-[13px] font-semibold text-brown'>{adminProfile.name}</span>
              <ChevronDown
                size={15}
                strokeWidth={1.8}
                className={`text-brown/45 transition-transform duration-200 ${
                  profileOpen ? 'rotate-180 text-sage-deep' : ''
                }`}
              />
            </button>

            {profileOpen && (
              <div
                id='admin-profile-menu'
                role='menu'
                aria-label='Admin account'
                className='animate-admin-pop absolute right-0 top-[calc(100%+0.55rem)] z-50 w-56 overflow-hidden rounded-2xl border border-sand/90 bg-cream p-1.5 shadow-[0_22px_50px_-28px_rgba(61,47,36,0.5)]'
              >
                <p className='px-2.5 pb-2 pt-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-sage-deep'>
                  Account
                </p>
                <div className='mb-1 h-px bg-sand/80' />
                {profileActions.map(({ label, icon: Icon, tone }) => (
                  <button
                    key={label}
                    type='button'
                    role='menuitem'
                    onClick={() => (label === 'Logout' ? handleLogout() : setProfileOpen(false))}
                    className={`flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-left text-[13px] font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage/35 ${
                      tone === 'clay'
                        ? 'text-clay hover:bg-clay/10'
                        : 'text-brown/70 hover:bg-sage/10 hover:text-brown'
                    }`}
                  >
                    <Icon
                      size={16}
                      strokeWidth={1.75}
                      className={tone === 'clay' ? 'text-clay' : 'text-brown/45'}
                    />
                    {label}
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            type='button'
            onClick={() => setMobileOpen((open) => !open)}
            aria-expanded={mobileOpen}
            aria-controls='admin-mobile-menu'
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className='inline-flex h-10 w-10 items-center justify-center rounded-xl border border-sand/90 bg-white/60 text-brown transition-colors duration-200 hover:border-sage/30 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage/35 focus-visible:ring-offset-2 focus-visible:ring-offset-cream md:hidden'
          >
            {mobileOpen ? <X size={20} strokeWidth={1.8} /> : <Menu size={20} strokeWidth={1.8} />}
          </button>
        </div>
      </div>

      <div
        id='admin-mobile-menu'
        aria-hidden={!mobileOpen}
        inert={!mobileOpen}
        className={`absolute inset-x-0 top-full z-40 overflow-hidden bg-cream/95 shadow-[0_26px_50px_-32px_rgba(61,47,36,0.55)] backdrop-blur-md transition-all duration-300 ease-out md:hidden ${
          mobileOpen ? 'max-h-152 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className='mx-auto w-full max-w-360 border-b border-sand/90 px-4 pb-5 pt-3 sm:px-6'>
          <nav aria-label='Mobile admin navigation'>
            <ul className='space-y-1'>
              {navItems.map(({ label, to, icon: Icon, end }) => (
                <li key={to}>
                  <NavLink
                    to={to}
                    end={end}
                    onClick={closeMenus}
                    className={mobileLinkClass}
                  >
                    {({ isActive }) => (
                      <>
                        <span
                          className={`flex h-8 w-8 items-center justify-center rounded-full ${
                            isActive
                              ? 'bg-sage/20 text-sage-deep'
                              : 'bg-sage/10 text-brown/45'
                          }`}
                        >
                          <Icon size={16} strokeWidth={1.8} />
                        </span>
                        <span>{label}</span>
                      </>
                    )}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className='my-3 h-px bg-sand/80' />

          <div className='rounded-2xl border border-sand/80 bg-white/55 p-2'>
            <div className='flex items-center gap-2.5 px-2 py-1.5'>
              <span className='flex h-8 w-8 items-center justify-center rounded-full bg-sage/15 text-sage-deep ring-1 ring-inset ring-sage/20'>
                <User size={15} strokeWidth={1.8} />
              </span>
              <span className='text-sm font-semibold text-brown'>{adminProfile.name}</span>
            </div>
            <div className='my-1 h-px bg-sand/70' />
            <div className='grid gap-0.5'>
              {profileActions.map(({ label, icon: Icon, tone }) => (
                <button
                  key={label}
                  type='button'
                  onClick={() => (label === 'Logout' ? handleLogout() : closeMenus())}
                  className={`flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-left text-[13px] font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage/35 ${
                    tone === 'clay'
                      ? 'text-clay hover:bg-clay/10'
                      : 'text-brown/70 hover:bg-sage/10 hover:text-brown'
                  }`}
                >
                  <Icon
                    size={16}
                    strokeWidth={1.75}
                    className={tone === 'clay' ? 'text-clay' : 'text-brown/45'}
                  />
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Navbar
