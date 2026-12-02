import { Link } from 'react-router-dom'
import { LuLeaf } from 'react-icons/lu'
import { assets } from '../assets/assets'

const shopLinks = [
    { label: 'All Products', to: '/collection' },
    { label: 'Honey', to: '/collection' },
    { label: 'Pickles', to: '/collection' },
    { label: 'Herbal Products', to: '/collection' },
]

const informationLinks = [
    { label: 'About Us', to: '/about' },
    { label: 'Contact Us', to: '/contact' },
    { label: 'FAQs' },
    { label: 'Return Policy' },
]

const connectLinks = [
    { label: 'Instagram', href: 'https://www.instagram.com/' },
    { label: 'Facebook', href: 'https://www.facebook.com/' },
    { label: 'Contact', to: '/contact' },
]

const HoneyDrop = ({ className = '' }) => (
    <svg
        viewBox='0 0 64 80'
        fill='none'
        aria-hidden='true'
        className={className}
    >
        <path
            d='M32 4C32 4 8 34 8 50C8 63.255 18.745 74 32 74C45.255 74 56 63.255 56 50C56 34 32 4 32 4Z'
            fill='currentColor'
            fillOpacity='0.22'
            stroke='currentColor'
            strokeOpacity='0.45'
            strokeWidth='2.5'
        />
        <path
            d='M24 56C21 53 19 49 19 45C19 40 22 34 26 28'
            stroke='currentColor'
            strokeOpacity='0.5'
            strokeWidth='2.5'
            strokeLinecap='round'
        />
    </svg>
)

const HoneyJar = ({ className = '' }) => (
    <svg
        viewBox='0 0 72 88'
        fill='none'
        aria-hidden='true'
        className={className}
    >
        <rect x='18' y='8' width='36' height='10' rx='4' fill='currentColor' fillOpacity='0.28' stroke='currentColor' strokeOpacity='0.45' strokeWidth='2.5' />
        <path
            d='M22 18H50L56 30V66C56 72.627 50.627 78 44 78H28C21.373 78 16 72.627 16 66V30L22 18Z'
            fill='currentColor'
            fillOpacity='0.18'
            stroke='currentColor'
            strokeOpacity='0.45'
            strokeWidth='2.5'
        />
        <path
            d='M24 38H48V60C48 64.418 44.418 68 40 68H32C27.582 68 24 64.418 24 60V38Z'
            fill='currentColor'
            fillOpacity='0.22'
        />
        <path d='M30 44V58M36 44V60M42 44V58' stroke='currentColor' strokeOpacity='0.35' strokeWidth='2' strokeLinecap='round' />
    </svg>
)

const FooterLink = ({ item }) => {
    const className =
        'inline-flex font-sans text-sm text-olive transition-colors duration-300 hover:text-forest focus-visible:outline-none focus-visible:text-forest'

    if (item.to) {
        return (
            <Link to={item.to} className={className}>
                {item.label}
            </Link>
        )
    }

    if (item.href) {
        return (
            <a href={item.href} target='_blank' rel='noopener noreferrer' className={className}>
                {item.label}
            </a>
        )
    }

    return <span className='font-sans text-sm text-olive/55'>{item.label}</span>
}

const FooterColumn = ({ title, links }) => (
    <div>
        <h3 className='font-sans text-[11px] font-semibold tracking-[0.22em] text-clay uppercase'>
            {title}
        </h3>
        <ul className='mt-5 space-y-3'>
            {links.map((item) => (
                <li key={item.label}>
                    <FooterLink item={item} />
                </li>
            ))}
        </ul>
    </div>
)

const currentYear = new Date().getFullYear()

const Footer = () => {
    return (
        <footer className='relative overflow-hidden bg-[linear-gradient(180deg,#f7f2e5_0%,#efe5cf_24%,#ddd0b0_42%,#8a9870_62%,#556f4d_78%,#314d35_100%)]'>
            <div
                aria-hidden='true'
                className='pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(251,248,240,0.7),transparent_32%),radial-gradient(circle_at_82%_18%,rgba(200,154,60,0.1),transparent_26%)]'
            />

            <div className='relative px-4 pt-14 sm:px-[5vw] sm:pt-16 md:px-[7vw] lg:px-[9vw] lg:pt-20'>
                <div className='grid gap-12 border-b border-forest/10 pb-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-16 lg:pb-14'>
                    <div className='max-w-md'>
                        <img
                            src={assets.logo}
                            alt='Aryabhumi'
                            className='h-16 w-auto object-contain sm:h-18'
                        />
                        <p className='mt-6 font-serif text-2xl leading-snug text-forest sm:text-[2rem]'>
                            Eat Natural, Feel Healthy,
                            <span className='block italic text-clay'>Live Happy.</span>
                        </p>
                        <p className='mt-5 max-w-sm font-sans text-sm leading-7 text-olive'>
                            From golden honey to traditional pickles, herbal blends, and wholesome treats,
                            Aryabhumi brings nature&apos;s goodness to your home with care, purity, and tradition.
                        </p>
                        <p className='mt-8 font-sans text-xs tracking-[0.12em] text-olive/80 uppercase'>
                            &copy; {currentYear} Aryabhumi. All rights reserved.
                        </p>
                    </div>

                    <div className='grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3 sm:gap-x-10'>
                        <FooterColumn title='Shop' links={shopLinks} />
                        <FooterColumn title='Information' links={informationLinks} />
                        <FooterColumn title='Connect' links={connectLinks} />
                    </div>
                </div>
            </div>

            <div className='relative mt-8 overflow-hidden sm:mt-10 lg:mt-12'>
                <div
                    aria-hidden='true'
                    className='pointer-events-none absolute inset-x-0 top-0 h-24 bg-linear-to-b from-[#35513a]/0 to-[#2f4a34]/0'
                />

                <HoneyDrop className='absolute left-[8%] top-2 h-10 w-8 text-[#f0d58a]/70 sm:left-[12%] sm:top-0 sm:h-14 sm:w-11 lg:h-16 lg:w-12' />
                <LuLeaf
                    aria-hidden='true'
                    strokeWidth={1.4}
                    className='absolute left-[24%] top-8 h-7 w-7 rotate-[-18deg] text-[#dce8d2]/45 sm:left-[28%] sm:top-6 sm:h-9 sm:w-9'
                />
                <HoneyJar className='absolute right-[10%] top-0 h-12 w-10 text-[#f0d58a]/55 sm:right-[14%] sm:h-16 sm:w-14 lg:h-20 lg:w-16' />
                <LuLeaf
                    aria-hidden='true'
                    strokeWidth={1.4}
                    className='absolute right-[24%] top-10 h-6 w-6 rotate-24 text-[#dce8d2]/40 sm:right-[27%] sm:top-8 sm:h-8 sm:w-8'
                />

                <div className='px-4 pt-14 pb-0 sm:px-[5vw] sm:pt-16 md:px-[7vw] lg:px-[9vw]'>
                    <p
                        aria-hidden='true'
                        className='select-none translate-y-[11%] whitespace-nowrap text-center font-serif text-[18vw] leading-[0.78] tracking-[-0.045em] text-[#f3ebd8]/90 sm:text-[16.5vw] lg:text-[15vw]'
                    >
                        ARYABHUMI
                    </p>
                </div>

                <div className='pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-linear-to-t from-[#294230]/35 to-transparent' />
            </div>
        </footer>
    )
}

export default Footer