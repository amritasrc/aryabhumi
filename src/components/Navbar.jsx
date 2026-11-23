import { useEffect, useRef, useState } from 'react'
import {
    FiChevronDown,
    FiLogOut,
    FiMenu,
    FiPackage,
    FiSearch,
    FiShoppingBag,
    FiUser,
    FiX,
} from 'react-icons/fi'
import { Link, NavLink } from 'react-router-dom'
import { assets } from '../assets/assets'

const navItems = [
    { label: 'HOME', to: '/' },
    { label: 'COLLECTION', to: '/collection' },
    { label: 'ABOUT', to: '/about' },
    { label: 'CONTACT', to: '/contact' },
]

const profileItems = [
    { label: 'My Profile', icon: FiUser },
    { label: 'Orders', icon: FiPackage, to: '/orders' },
    { label: 'Logout', icon: FiLogOut },
]

const desktopLinkClass =
    'group inline-flex flex-col items-center gap-1.5 py-2 font-serif text-[10px] tracking-[0.18em] uppercase transition-colors duration-300 ease-out hover:text-forest focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-honey/60 focus-visible:ring-offset-2 focus-visible:ring-offset-ivory sm:text-[11px] lg:text-xs lg:tracking-[0.2em]'

const mobileLinkClass =
    'flex min-h-12 items-center justify-between border-b border-sand/70 py-3 font-serif text-[13px] tracking-[0.18em] uppercase transition-colors duration-300 hover:text-forest focus-visible:outline-none focus-visible:text-forest'

const iconButtonClass =
    'relative inline-flex h-10 w-10 items-center justify-center rounded-full text-forest transition-all duration-300 ease-out hover:bg-honey/10 hover:text-forest focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-honey/60 focus-visible:ring-offset-2 focus-visible:ring-offset-ivory'

const profileItemClass =
    'flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left font-sans text-[13px] text-olive transition-colors duration-200 hover:bg-honey/10 hover:text-forest focus-visible:bg-honey/10 focus-visible:text-forest focus-visible:outline-none'

const ProfileItem = ({ icon: Icon, label, to, onNavigate }) => {
    const content = (
        <>
            <Icon size={16} strokeWidth={1.6} className='shrink-0 text-honey' />
            <span>{label}</span>
        </>
    )

    return to ? (
        <Link to={to} onClick={onNavigate} role='menuitem' className={profileItemClass}>
            {content}
        </Link>
    ) : (
        <button type='button' onClick={onNavigate} role='menuitem' className={profileItemClass}>
            {content}
        </button>
    )
}

const ProfileMenuItems = ({ onNavigate }) => (
    <div className='rounded-xl border border-sand bg-ivory p-2 shadow-[0_18px_40px_-24px_rgba(34,70,47,0.55)]'>
        <div role='menu' aria-label='Account options'>
            <ProfileItem icon={profileItems[0].icon} label={profileItems[0].label} onNavigate={onNavigate} />
            <ProfileItem
                icon={profileItems[1].icon}
                label={profileItems[1].label}
                to={profileItems[1].to}
                onNavigate={onNavigate}
            />
            <div role='separator' className='my-1 h-px bg-sand/70' />
            <ProfileItem icon={profileItems[2].icon} label={profileItems[2].label} onNavigate={onNavigate} />
        </div>
    </div>
)

const CartBadge = ({ inline = false }) => (
    <span
        className={
            inline
                ? 'flex h-5 min-w-5 items-center justify-center rounded-full bg-honey px-1.5 text-[10px] font-semibold text-forest'
                : 'absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-honey px-1 text-[9px] font-semibold text-forest'
        }
    >
        10
    </span>
)

const Navbar = () => {
    const [menuOpen, setMenuOpen] = useState(false)
    const [searchOpen, setSearchOpen] = useState(false)
    const [profileOpen, setProfileOpen] = useState(false)
    const [mobileSearchOpen, setMobileSearchOpen] = useState(false)
    const [mobileProfileOpen, setMobileProfileOpen] = useState(false)

    const desktopSearchRef = useRef(null)
    const desktopSearchInputRef = useRef(null)
    const desktopProfileRef = useRef(null)
    const mobileSearchRef = useRef(null)
    const mobileProfileRef = useRef(null)
    const hoveredProfileRef = useRef(false)

    useEffect(() => {
        if (searchOpen) desktopSearchInputRef.current?.focus()
    }, [searchOpen])

    useEffect(() => {
        const closeOnEscape = (event) => {
            if (event.key !== 'Escape') return
            setMenuOpen(false)
            setSearchOpen(false)
            setProfileOpen(false)
            setMobileSearchOpen(false)
            setMobileProfileOpen(false)
        }

        window.addEventListener('keydown', closeOnEscape)
        return () => window.removeEventListener('keydown', closeOnEscape)
    }, [])

    useEffect(() => {
        const closeOnOutsidePointer = (event) => {
            const regions = [
                desktopSearchRef.current,
                desktopProfileRef.current,
                mobileSearchRef.current,
                mobileProfileRef.current,
            ]
            if (regions.some((region) => region?.contains(event.target))) return

            setSearchOpen(false)
            setProfileOpen(false)
            setMobileSearchOpen(false)
            setMobileProfileOpen(false)
        }

        document.addEventListener('pointerdown', closeOnOutsidePointer)
        return () => document.removeEventListener('pointerdown', closeOnOutsidePointer)
    }, [])

    return (
        <>
            <div className='bg-forest text-[#EFE3C4]'>
                <div className='flex h-8 items-center justify-center gap-3 px-4 text-[9px] font-medium tracking-[0.24em] uppercase sm:h-9 sm:text-[10px]'>
                    <span aria-hidden='true' className='hidden h-px w-8 bg-honey/70 sm:block lg:w-12' />
                    <span>Pure by nature · Made with care</span>
                    <span aria-hidden='true' className='hidden h-px w-8 bg-honey/70 sm:block lg:w-12' />
                </div>
            </div>

            <header className='sticky top-0 z-50 border-b border-sand bg-ivory/95 shadow-[0_12px_30px_-26px_rgba(34,70,47,0.6)] backdrop-blur-md'>
                <div className='flex h-20 items-center justify-between gap-4 px-4 sm:h-24 sm:gap-6 sm:px-[5vw] md:px-[7vw] lg:h-26 lg:px-[9vw]'>
                    <NavLink
                        to='/'
                        aria-label='Aryabhumi — home'
                        className='group inline-flex shrink-0 items-center rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-honey/70 focus-visible:ring-offset-4 focus-visible:ring-offset-ivory'
                    >
                        <img
                            src={assets.logo}
                            alt='Aryabhumi'
                            className='h-17 w-auto object-contain transition-transform duration-500 ease-out group-hover:scale-[1.025] sm:h-20 lg:h-23'
                        />
                    </NavLink>

                    <nav aria-label='Primary navigation' className='hidden sm:block'>
                        <ul className='flex items-center gap-4 md:gap-8 lg:gap-12'>
                            {navItems.map(({ label, to }) => (
                                <li key={to}>
                                    <NavLink to={to} end={to === '/'} className={desktopLinkClass}>
                                        {({ isActive }) => (
                                            <>
                                                <span className={isActive ? 'text-forest' : 'text-olive'}>{label}</span>
                                                <span
                                                    aria-hidden='true'
                                                    className={`block h-0.5 rounded-full bg-honey transition-all duration-300 ease-out group-hover:w-1/2 ${isActive ? 'w-full' : 'w-0'}`}
                                                />
                                            </>
                                        )}
                                    </NavLink>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    <div className='hidden items-center gap-1 sm:flex'>
                        <div ref={desktopSearchRef} className='relative'>
                            <button
                                type='button'
                                onClick={() => setSearchOpen((open) => !open)}
                                aria-label='Search'
                                aria-expanded={searchOpen}
                                className={iconButtonClass}
                            >
                                <FiSearch size={19} strokeWidth={1.6} />
                            </button>
                            <div
                                role='search'
                                aria-hidden={!searchOpen}
                                inert={!searchOpen}
                                className={`popover absolute right-0 top-full z-50 w-72 pt-3 ${searchOpen ? 'popover-open' : ''}`}
                            >
                                <div className='flex items-center gap-2 rounded-xl border border-sand bg-ivory px-3 py-2 shadow-[0_18px_40px_-24px_rgba(34,70,47,0.55)]'>
                                    <FiSearch size={16} strokeWidth={1.6} className='shrink-0 text-honey' />
                                    <input
                                        ref={desktopSearchInputRef}
                                        type='search'
                                        aria-label='Search products'
                                        placeholder='Search Aryabhumi'
                                        className='min-w-0 flex-1 bg-transparent text-sm text-forest placeholder:text-olive/70 focus:outline-none'
                                    />
                                </div>
                            </div>
                        </div>

                        <div
                            ref={desktopProfileRef}
                            className='relative'
                            onPointerEnter={(event) => {
                                if (event.pointerType !== 'mouse') return
                                hoveredProfileRef.current = true
                                setProfileOpen(true)
                            }}
                            onPointerLeave={(event) => {
                                if (event.pointerType !== 'mouse') return
                                hoveredProfileRef.current = false
                                setProfileOpen(false)
                            }}
                            onFocus={() => setProfileOpen(true)}
                            onBlur={(event) => {
                                if (!event.currentTarget.contains(event.relatedTarget)) setProfileOpen(false)
                            }}
                        >
                            <button
                                type='button'
                                aria-label='Account menu'
                                aria-haspopup='menu'
                                aria-expanded={profileOpen}
                                onClick={(event) => {
                                    if (hoveredProfileRef.current || event.detail === 0) return
                                    setProfileOpen((open) => !open)
                                }}
                                className={iconButtonClass}
                            >
                                <FiUser size={19} strokeWidth={1.6} />
                            </button>
                            <div
                                id='account-menu'
                                aria-hidden={!profileOpen}
                                inert={!profileOpen}
                                className={`popover absolute right-0 top-full z-50 w-56 pt-3 ${profileOpen ? 'popover-open' : ''}`}
                            >
                                <ProfileMenuItems onNavigate={() => setProfileOpen(false)} />
                            </div>
                        </div>

                        <Link to='/cart' aria-label={`Cart, 10 items`} className={iconButtonClass}>
                            <FiShoppingBag size={19} strokeWidth={1.6} />
                            <CartBadge />
                        </Link>
                    </div>

                    <button
                        type='button'
                        onClick={() => setMenuOpen((open) => !open)}
                        aria-expanded={menuOpen}
                        aria-controls='mobile-navigation'
                        aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                        className='inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-sand text-forest transition-colors duration-300 hover:border-honey hover:bg-honey/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-honey/60 sm:hidden'
                    >
                        {menuOpen ? <FiX size={20} strokeWidth={1.6} /> : <FiMenu size={20} strokeWidth={1.6} />}
                    </button>
                </div>

                {menuOpen && (
                    <nav
                        id='mobile-navigation'
                        aria-label='Mobile navigation'
                        className='animate-menu-drop absolute inset-x-0 top-full border-b border-sand bg-ivory px-4 pb-5 pt-1 shadow-[0_20px_40px_-28px_rgba(34,70,47,0.7)] sm:hidden'
                    >
                        <ul>
                            {navItems.map(({ label, to }) => (
                                <li key={to}>
                                    <NavLink
                                        to={to}
                                        end={to === '/'}
                                        onClick={() => setMenuOpen(false)}
                                        className={mobileLinkClass}
                                    >
                                        {({ isActive }) => (
                                            <>
                                                <span className={isActive ? 'text-forest' : 'text-olive'}>{label}</span>
                                                <span
                                                    aria-hidden='true'
                                                    className={`h-1.5 w-1.5 rounded-full bg-honey transition-transform duration-300 ${isActive ? 'scale-100' : 'scale-0'}`}
                                                />
                                            </>
                                        )}
                                    </NavLink>
                                </li>
                            ))}
                        </ul>

                        <div className='mt-4 border-t border-sand pt-2'>
                            <div ref={mobileSearchRef}>
                                <button
                                    type='button'
                                    onClick={() => setMobileSearchOpen((open) => !open)}
                                    aria-expanded={mobileSearchOpen}
                                    aria-controls='mobile-search'
                                    className='flex min-h-12 w-full items-center justify-between py-3 text-left font-serif text-[13px] tracking-[0.18em] text-olive uppercase transition-colors hover:text-forest focus-visible:outline-none focus-visible:text-forest'
                                >
                                    <span className='flex items-center gap-3'>
                                        <FiSearch size={18} strokeWidth={1.6} className='text-forest' />
                                        Search
                                    </span>
                                    <FiChevronDown
                                        size={16}
                                        strokeWidth={1.6}
                                        className={`text-honey transition-transform duration-300 ${mobileSearchOpen ? 'rotate-180' : ''}`}
                                    />
                                </button>
                                <div
                                    id='mobile-search'
                                    inert={!mobileSearchOpen}
                                    className={`disclosure ${mobileSearchOpen ? 'disclosure-open' : ''}`}
                                >
                                    <div>
                                        <div className='mb-3 flex items-center gap-2 rounded-lg border border-sand bg-ivory px-3 py-2'>
                                            <FiSearch size={16} strokeWidth={1.6} className='shrink-0 text-honey' />
                                            <input
                                                type='search'
                                                aria-label='Search products'
                                                placeholder='Search Aryabhumi'
                                                className='min-w-0 flex-1 bg-transparent text-sm text-forest placeholder:text-olive/70 focus:outline-none'
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div ref={mobileProfileRef}>
                                <button
                                    type='button'
                                    onClick={() => setMobileProfileOpen((open) => !open)}
                                    aria-expanded={mobileProfileOpen}
                                    aria-controls='mobile-account-menu'
                                    className='flex min-h-12 w-full items-center justify-between border-b border-sand/70 py-3 text-left font-serif text-[13px] tracking-[0.18em] text-olive uppercase transition-colors hover:text-forest focus-visible:outline-none focus-visible:text-forest'
                                >
                                    <span className='flex items-center gap-3'>
                                        <FiUser size={18} strokeWidth={1.6} className='text-forest' />
                                        Account
                                    </span>
                                    <FiChevronDown
                                        size={16}
                                        strokeWidth={1.6}
                                        className={`text-honey transition-transform duration-300 ${mobileProfileOpen ? 'rotate-180' : ''}`}
                                    />
                                </button>
                                <div
                                    id='mobile-account-menu'
                                    inert={!mobileProfileOpen}
                                    className={`disclosure ${mobileProfileOpen ? 'disclosure-open' : ''}`}
                                >
                                    <div>
                                        <div className='mb-3'>
                                            <ProfileMenuItems onNavigate={() => setMobileProfileOpen(false)} />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <Link
                                to='/cart'
                                onClick={() => setMenuOpen(false)}
                                className='flex min-h-12 items-center justify-between py-3 font-serif text-[13px] tracking-[0.18em] text-olive uppercase transition-colors hover:text-forest focus-visible:outline-none focus-visible:text-forest'
                            >
                                <span className='flex items-center gap-3'>
                                    <FiShoppingBag size={18} strokeWidth={1.6} className='text-forest' />
                                    Cart
                                </span>
                                <CartBadge inline />
                            </Link>
                        </div>
                    </nav>
                )}
            </header>
        </>
    )
}

export default Navbar
