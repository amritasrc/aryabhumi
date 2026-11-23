import { FiArrowRight, FiArrowUpRight, FiAward, FiHeart } from 'react-icons/fi'
import { LuLeaf } from 'react-icons/lu'
import { Link } from 'react-router-dom'
import { products } from '../assets/assets'

// Reuse the existing honey photography from the product catalogue.
const heroImage = products.find((product) => product.id === 'honey01').image.replace('w=800', 'w=1400&q=85')

const trustPoints = [
    { icon: LuLeaf, label: '100% Natural' },
    { icon: FiAward, label: 'Traditional Recipes' },
    { icon: FiHeart, label: 'Made with Care' },
]

const Hero = () => {
    return (
        <section className='hero-surface relative overflow-hidden rounded-3xl border border-sand/70 px-6 py-12 sm:px-10 sm:py-14 lg:grid lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-12 lg:px-14 lg:py-20 xl:px-20'>
            <div aria-hidden='true' className='hero-dots pointer-events-none absolute inset-0 opacity-40' />
            <div aria-hidden='true' className='pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-honey/15 blur-3xl' />
            <div aria-hidden='true' className='pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-forest/5 blur-3xl' />

            <div className='relative z-10 max-w-xl'>
                <div className='inline-flex items-center gap-3'>
                    <span aria-hidden='true' className='h-px w-8 bg-honey' />
                    <span className='font-sans text-[10px] font-semibold tracking-[0.28em] text-clay uppercase'>
                        Purely rooted in nature
                    </span>
                </div>

                <h1 className='mt-6 font-serif text-4xl leading-tight tracking-tight text-forest sm:text-5xl lg:text-6xl xl:text-7xl'>
                    Eat Natural,
                    <br />
                    <span className='italic text-clay'>Feel Healthy,</span>
                    <br />
                    Live Happy.
                </h1>

                <p className='mt-6 max-w-lg font-sans text-sm leading-7 text-olive sm:text-base'>
                    From golden honey to traditional pickles, vinegar, papad, chips, bari, herbal blends and
                    sweets — Aryabhumi brings nature's finest to your table, made with care.
                </p>

                <div className='mt-8 flex flex-wrap items-center gap-3 sm:gap-4'>
                    <Link
                        to='/collection'
                        className='group inline-flex items-center gap-2 rounded-full bg-forest px-7 py-3.5 font-sans text-[11px] font-semibold tracking-[0.16em] text-ivory uppercase shadow-[0_14px_30px_-16px_rgba(34,70,47,0.85)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#1b3826] hover:shadow-[0_18px_34px_-14px_rgba(34,70,47,0.85)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-honey focus-visible:ring-offset-2 focus-visible:ring-offset-ivory'
                    >
                        Explore Products
                        <FiArrowRight
                            size={16}
                            strokeWidth={1.8}
                            className='transition-transform duration-300 group-hover:translate-x-1'
                        />
                    </Link>
                    <Link
                        to='/about'
                        className='group inline-flex items-center gap-2 rounded-full border border-forest/20 px-6 py-3.5 font-sans text-[11px] font-semibold tracking-[0.16em] text-forest uppercase transition-colors duration-300 hover:border-honey hover:bg-honey/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-honey/60 focus-visible:ring-offset-2 focus-visible:ring-offset-ivory'
                    >
                        Our Story
                        <FiArrowUpRight
                            size={15}
                            strokeWidth={1.8}
                            className='text-honey transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5'
                        />
                    </Link>
                </div>

                <div className='mt-10 flex flex-wrap gap-x-7 gap-y-3 border-t border-sand pt-6'>
                    {trustPoints.map(({ icon: Icon, label }) => (
                        <div key={label} className='inline-flex items-center gap-2'>
                            <Icon size={15} strokeWidth={1.6} className='text-honey' />
                            <span className='font-sans text-[10px] font-medium tracking-[0.14em] text-olive uppercase'>
                                {label}
                            </span>
                        </div>
                    ))}
                </div>
            </div>

            <div className='relative z-10 mt-14 lg:mt-0'>
                <div className='relative mx-auto max-w-md lg:max-w-none'>
                    <div aria-hidden='true' className='absolute -inset-4 rounded-3xl border border-honey/30' />
                    <div aria-hidden='true' className='absolute -left-10 -top-10 h-40 w-40 rounded-full bg-honey/20 blur-2xl' />

                    <div className='relative overflow-hidden rounded-3xl shadow-[0_30px_60px_-30px_rgba(58,45,25,0.6)]'>
                        <img
                            src={heroImage}
                            alt='Golden natural honey with honeycomb'
                            className='h-72 w-full object-cover transition-transform duration-700 ease-out hover:scale-105 sm:h-96 lg:h-120 xl:h-128'
                        />
                        <div aria-hidden='true' className='absolute inset-0 bg-linear-to-t from-forest/25 via-transparent to-transparent' />
                    </div>

                    <div className='absolute -left-3 top-8 flex h-24 w-24 flex-col items-center justify-center rounded-full border-4 border-ivory bg-forest text-center text-ivory shadow-xl sm:-left-6 sm:h-28 sm:w-28'>
                        <LuLeaf size={18} strokeWidth={1.6} className='text-honey' />
                        <span className='mt-1 font-sans text-[9px] font-semibold leading-tight tracking-[0.14em] uppercase'>
                            100%
                            <br />
                            Natural
                        </span>
                    </div>

                    <div className='absolute -bottom-5 right-2 rounded-xl border border-sand bg-ivory/95 px-4 py-3 shadow-lg backdrop-blur-sm sm:right-6'>
                        <p className='font-serif text-sm text-forest'>Golden Harvest Honey</p>
                        <p className='mt-1 font-sans text-[10px] tracking-[0.14em] text-olive uppercase'>
                            Pure · Raw · Seasonal
                        </p>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Hero
