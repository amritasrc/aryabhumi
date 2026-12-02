import {
    FiArrowRight,
    FiArrowUpRight,
    FiAward,
    FiCoffee,
    FiEye,
    FiHeart,
    FiTarget,
    FiUsers,
} from 'react-icons/fi'
import { LuLeaf } from 'react-icons/lu'
import { Link } from 'react-router-dom'
import { assets, products } from '../assets/assets'
import Title from '../components/Title'

const heroTrustPoints = [
    { icon: LuLeaf, label: 'Natural ingredients' },
    { icon: FiHeart, label: 'Traditional practices' },
    { icon: FiAward, label: 'Made with care' },
]

const brandValues = [
    {
        icon: FiTarget,
        label: 'Our Mission',
        description:
            'To make natural and traditional products accessible while encouraging healthier and more conscious choices.',
        variant: 'forest',
    },
    {
        icon: FiEye,
        label: 'Our Vision',
        description:
            'To build a trusted platform that celebrates nature, traditional goodness, and authentic products.',
        variant: 'cream',
    },
]

const features = [
    {
        icon: LuLeaf,
        title: 'Natural Goodness',
        description: 'Products inspired by nature and traditional practices.',
    },
    {
        icon: FiAward,
        title: 'Quality First',
        description: 'A focus on quality ingredients and careful preparation.',
    },
    {
        icon: FiCoffee,
        title: 'Traditional Taste',
        description: 'Celebrating authentic flavours and homemade goodness.',
    },
    {
        icon: FiUsers,
        title: 'Customer Trust',
        description: 'Building lasting relationships through quality and service.',
    },
]

const philosophyPillars = ['Choose natural', 'Honour tradition', 'Live well']

const storyImage =
    products.find((product) => product.id === 'pickle01')?.image || assets.heroImg

const About = () => {
    return (
        <div className='pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24'>
            {/* About Hero */}
            <section
                aria-labelledby='about-hero-heading'
                className='hero-surface relative overflow-hidden rounded-3xl border border-sand/70 px-6 py-12 sm:px-10 sm:py-14 lg:grid lg:grid-cols-[1.02fr_0.98fr] lg:items-center lg:gap-12 lg:px-14 lg:py-16 xl:px-20'
            >
                <div
                    aria-hidden='true'
                    className='hero-dots pointer-events-none absolute inset-0 opacity-40'
                />
                <div
                    aria-hidden='true'
                    className='pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-honey/15 blur-3xl'
                />
                <div
                    aria-hidden='true'
                    className='pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-forest/5 blur-3xl'
                />

                <div className='relative z-10 max-w-xl'>
                    <div className='inline-flex items-center gap-3'>
                        <span aria-hidden='true' className='h-px w-8 bg-honey' />
                        <span className='font-sans text-[10px] font-semibold tracking-[0.28em] text-clay uppercase'>
                            About Aryabhumi
                        </span>
                    </div>

                    <h1
                        id='about-hero-heading'
                        className='mt-6 font-serif text-4xl leading-tight tracking-tight text-forest sm:text-5xl lg:text-[3.25rem] xl:text-6xl'
                    >
                        Bringing Nature
                        <br />
                        <span className='italic text-clay'>Closer to You</span>
                    </h1>

                    <p className='mt-6 max-w-lg font-sans text-sm leading-7 text-olive sm:text-base'>
                        Aryabhumi is a celebration of nature&apos;s simple goodness. We bring
                        natural, traditional, and homemade products to your everyday table with
                        care, honesty, and a deep respect for authentic flavours.
                    </p>

                    <div className='mt-8 flex flex-wrap items-center gap-3 sm:gap-4'>
                        <Link
                            to='/collection'
                            className='group inline-flex items-center gap-2 rounded-full bg-forest px-7 py-3.5 font-sans text-[11px] font-semibold tracking-[0.16em] text-ivory uppercase shadow-[0_14px_30px_-16px_rgba(34,70,47,0.85)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#1b3826] hover:shadow-[0_18px_34px_-14px_rgba(34,70,47,0.85)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-honey focus-visible:ring-offset-2 focus-visible:ring-offset-ivory'
                        >
                            Explore Collection
                            <FiArrowRight
                                size={16}
                                strokeWidth={1.8}
                                className='transition-transform duration-300 group-hover:translate-x-1'
                            />
                        </Link>
                        <a
                            href='#our-story'
                            className='group inline-flex items-center gap-2 rounded-full border border-forest/20 px-6 py-3.5 font-sans text-[11px] font-semibold tracking-[0.16em] text-forest uppercase transition-colors duration-300 hover:border-honey hover:bg-honey/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-honey/60 focus-visible:ring-offset-2 focus-visible:ring-offset-ivory'
                        >
                            Read Our Story
                            <FiArrowUpRight
                                size={15}
                                strokeWidth={1.8}
                                className='text-honey transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5'
                            />
                        </a>
                    </div>

                    <div className='mt-10 flex flex-wrap gap-x-7 gap-y-3 border-t border-sand pt-6'>
                        {heroTrustPoints.map(({ icon: Icon, label }) => (
                            <div key={label} className='inline-flex items-center gap-2'>
                                <Icon size={15} strokeWidth={1.6} className='text-honey' />
                                <span className='font-sans text-[10px] font-medium tracking-[0.14em] text-olive uppercase'>
                                    {label}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className='relative z-10 mt-12 lg:mt-0'>
                    <div className='relative mx-auto max-w-md lg:max-w-none'>
                        <div
                            aria-hidden='true'
                            className='absolute -inset-3 rounded-4xl border border-honey/30 sm:-inset-4'
                        />
                        <div
                            aria-hidden='true'
                            className='absolute -left-10 -top-10 h-40 w-40 rounded-full bg-honey/20 blur-2xl'
                        />

                        <div className='relative overflow-hidden rounded-3xl shadow-[0_30px_60px_-30px_rgba(58,45,25,0.6)]'>
                            <img
                                src={assets.heroImg}
                                alt='Golden natural honey with honeycomb'
                                className='h-72 w-full object-cover transition-transform duration-700 ease-out hover:scale-105 sm:h-96 lg:h-120 xl:h-128'
                            />
                            <div
                                aria-hidden='true'
                                className='absolute inset-0 bg-linear-to-t from-forest/25 via-transparent to-transparent'
                            />
                        </div>

                        <div className='absolute bottom-4 left-4 right-4 flex items-center gap-3 rounded-xl border border-sand bg-ivory/95 px-4 py-3 shadow-lg backdrop-blur-sm sm:right-auto'>
                            <span className='flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-honey/15 text-clay'>
                                <LuLeaf size={17} strokeWidth={1.6} />
                            </span>
                            <div>
                                <p className='font-serif text-sm text-forest'>Rooted in nature</p>
                                <p className='mt-0.5 font-sans text-[10px] tracking-[0.14em] text-olive uppercase'>
                                    Simple · Honest · Wholesome
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Our Story */}
            <section
                id='our-story'
                aria-labelledby='our-story-heading'
                className='mt-16 scroll-mt-28 sm:mt-20 lg:mt-24'
            >
                <div className='grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16'>
                    <div className='relative order-2 lg:order-1'>
                        <div
                            aria-hidden='true'
                            className='absolute -inset-3 rounded-4xl border border-honey/25 sm:-inset-4'
                        />
                        <div className='relative overflow-hidden rounded-3xl border border-sand/70 bg-linear-to-b from-[#f7f2e6] to-[#efe6d4]'>
                            <img
                                src={storyImage}
                                alt='Traditional homemade pickle made with natural ingredients'
                                loading='lazy'
                                decoding='async'
                                className='aspect-4/5 w-full object-cover sm:aspect-5/6'
                            />
                            <div
                                aria-hidden='true'
                                className='absolute inset-0 bg-linear-to-t from-forest/20 via-transparent to-transparent'
                            />
                        </div>

                        <div className='absolute bottom-4 left-4 right-4 rounded-xl border border-sand bg-ivory/95 px-4 py-3 shadow-lg backdrop-blur-sm sm:left-6 sm:right-auto'>
                            <p className='font-serif text-sm text-forest'>
                                Traditional recipes, honest ingredients
                            </p>
                            <p className='mt-1 font-sans text-[10px] tracking-[0.14em] text-olive uppercase'>
                                Made the familiar way
                            </p>
                        </div>
                    </div>

                    <div className='order-1 min-w-0 lg:order-2'>
                        <Title
                            id='our-story-heading'
                            eyebrow='Where it began'
                            text1='Our Story'
                        />

                        <div className='mt-6 space-y-5 font-sans text-sm leading-7 text-olive sm:text-base'>
                            <p>
                                Aryabhumi began with a simple belief: the best things often come
                                from nature, prepared with the care and simplicity that traditional
                                kitchens are known for.
                            </p>
                            <p>
                                We bring together natural, traditional, and homemade products —
                                from golden honey and tangy pickles to papad, herbal blends, and
                                sweets — so that everyday meals can carry a little more goodness.
                            </p>
                            <p>
                                Every product reflects our respect for traditional practices,
                                quality ingredients, and authentic flavours. We choose with care,
                                because what reaches your table should feel honest and familiar.
                            </p>
                        </div>

                        <blockquote className='mt-8 border-l-2 border-honey pl-5'>
                            <p className='font-serif text-xl leading-relaxed text-forest sm:text-2xl'>
                                Nature, tradition, and care — in every product we share.
                            </p>
                        </blockquote>
                    </div>
                </div>
            </section>

            {/* Mission & Vision */}
            <section
                aria-labelledby='mission-vision-heading'
                className='mt-16 sm:mt-20 lg:mt-24'
            >
                <Title
                    id='mission-vision-heading'
                    align='center'
                    eyebrow='What guides us'
                    text1='Our Mission & Vision'
                    subtitle='Two simple ideas shape everything we do — making natural goodness accessible and building a platform rooted in trust.'
                />

                <div className='mt-10 grid gap-6 md:grid-cols-2 sm:mt-12'>
                    {brandValues.map(({ icon: Icon, label, description, variant }) => (
                        <article
                            key={label}
                            className={`relative overflow-hidden rounded-3xl border p-7 sm:p-9 ${
                                variant === 'forest'
                                    ? 'border-forest/20 bg-forest text-ivory'
                                    : 'border-sand/70 bg-[#fbf8f1] text-forest'
                            }`}
                        >
                            <div
                                aria-hidden='true'
                                className={`pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full blur-3xl ${
                                    variant === 'forest' ? 'bg-honey/15' : 'bg-honey/10'
                                }`}
                            />

                            <div className='relative'>
                                <span
                                    className={`inline-flex h-11 w-11 items-center justify-center rounded-full ${
                                        variant === 'forest'
                                            ? 'bg-ivory/10 text-honey'
                                            : 'bg-honey/10 text-clay'
                                    }`}
                                >
                                    <Icon size={20} strokeWidth={1.6} aria-hidden='true' />
                                </span>

                                <p
                                    className={`mt-6 font-sans text-[10px] font-semibold tracking-[0.24em] uppercase ${
                                        variant === 'forest' ? 'text-honey' : 'text-clay'
                                    }`}
                                >
                                    {label}
                                </p>

                                <p
                                    className={`mt-3 font-serif text-xl leading-relaxed sm:text-2xl ${
                                        variant === 'forest' ? 'text-ivory' : 'text-forest'
                                    }`}
                                >
                                    {description}
                                </p>
                            </div>
                        </article>
                    ))}
                </div>
            </section>

            {/* Why Choose Aryabhumi */}
            <section
                aria-labelledby='why-choose-heading'
                className='mt-16 sm:mt-20 lg:mt-24'
            >
                <Title
                    id='why-choose-heading'
                    align='center'
                    eyebrow='The Aryabhumi difference'
                    text1='Why Choose'
                    text2='Aryabhumi?'
                    subtitle='Good food starts with good choices. Here is what we focus on with every product we share.'
                />

                <div className='mt-10 grid grid-cols-1 gap-5 sm:mt-12 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4'>
                    {features.map(({ icon: Icon, title, description }) => (
                        <article
                            key={title}
                            className='group rounded-2xl border border-sand/70 bg-[#fbf8f1] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-honey/60 hover:shadow-[0_18px_40px_-28px_rgba(58,45,25,0.5)]'
                        >
                            <span className='inline-flex h-11 w-11 items-center justify-center rounded-full bg-honey/10 text-clay transition-colors duration-300 group-hover:bg-honey group-hover:text-forest'>
                                <Icon size={19} strokeWidth={1.6} aria-hidden='true' />
                            </span>
                            <h3 className='mt-5 font-serif text-xl text-forest'>{title}</h3>
                            <p className='mt-2 font-sans text-sm leading-6 text-olive'>
                                {description}
                            </p>
                        </article>
                    ))}
                </div>
            </section>

            {/* Our Philosophy */}
            <section
                aria-labelledby='philosophy-heading'
                className='relative mt-16 overflow-hidden rounded-3xl border border-sand/70 bg-linear-to-br from-[#f7f2e6] via-[#f2ead7] to-[#e9dcc0] px-6 py-14 text-center sm:mt-20 sm:px-10 sm:py-16 lg:mt-24 lg:py-20'
            >
                <div
                    aria-hidden='true'
                    className='hero-dots pointer-events-none absolute inset-0 opacity-30'
                />
                <div
                    aria-hidden='true'
                    className='pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full bg-honey/20 blur-3xl'
                />
                <div
                    aria-hidden='true'
                    className='pointer-events-none absolute -bottom-24 -right-16 h-64 w-64 rounded-full bg-forest/10 blur-3xl'
                />

                <div className='relative mx-auto max-w-3xl'>
                    <div className='flex items-center justify-center gap-3'>
                        <span aria-hidden='true' className='h-px w-7 bg-honey sm:w-9' />
                        <span className='font-sans text-[10px] font-semibold tracking-[0.28em] text-clay uppercase'>
                            Our Philosophy
                        </span>
                        <span aria-hidden='true' className='h-px w-7 bg-honey sm:w-9' />
                    </div>

                    <h2
                        id='philosophy-heading'
                        className='mt-5 font-serif text-3xl leading-tight tracking-tight text-forest sm:text-4xl lg:text-5xl'
                    >
                        Eat Natural, <span className='italic text-clay'>Feel Healthy,</span>
                        <br className='hidden sm:block' /> Live Happy
                    </h2>

                    <p className='mx-auto mt-6 max-w-2xl font-sans text-sm leading-7 text-olive sm:text-base'>
                        Choosing natural products is a small, everyday way of appreciating what
                        the earth offers and the traditions that have kept those simple joys alive.
                        It is about food that feels wholesome, familiar, and made with care.
                    </p>

                    <div className='mt-9 flex flex-wrap items-center justify-center gap-x-6 gap-y-3'>
                        {philosophyPillars.map((pillar) => (
                            <span key={pillar} className='inline-flex items-center gap-2'>
                                <LuLeaf size={14} strokeWidth={1.6} className='text-honey' />
                                <span className='font-sans text-[10px] font-semibold tracking-[0.16em] text-forest uppercase'>
                                    {pillar}
                                </span>
                            </span>
                        ))}
                    </div>
                </div>
            </section>

            {/* Call to Action */}
            <section
                aria-labelledby='about-cta-heading'
                className='relative mt-16 overflow-hidden rounded-3xl bg-forest px-6 py-14 text-center sm:mt-20 sm:px-10 sm:py-16 lg:mt-24'
            >
                <div
                    aria-hidden='true'
                    className='pointer-events-none absolute -left-20 -top-24 h-72 w-72 rounded-full bg-honey/15 blur-3xl'
                />
                <div
                    aria-hidden='true'
                    className='pointer-events-none absolute -bottom-24 -right-16 h-72 w-72 rounded-full bg-ivory/5 blur-3xl'
                />

                <div className='relative mx-auto max-w-2xl'>
                    <div className='flex items-center justify-center gap-3'>
                        <span aria-hidden='true' className='h-px w-7 bg-honey sm:w-9' />
                        <span className='font-sans text-[10px] font-semibold tracking-[0.28em] text-honey uppercase'>
                            From our shelves to your home
                        </span>
                        <span aria-hidden='true' className='h-px w-7 bg-honey sm:w-9' />
                    </div>

                    <h2
                        id='about-cta-heading'
                        className='mt-5 font-serif text-3xl leading-tight tracking-tight text-ivory sm:text-4xl lg:text-5xl'
                    >
                        Discover the <span className='italic text-honey'>Goodness of Nature</span>
                    </h2>

                    <p className='mx-auto mt-5 max-w-xl font-sans text-sm leading-7 text-ivory/70 sm:text-base'>
                        Explore our collection of natural, traditional, and homemade products and
                        find something wholesome for your table.
                    </p>

                    <Link
                        to='/collection'
                        className='group mt-8 inline-flex items-center gap-2 rounded-full bg-honey px-7 py-3.5 font-sans text-[11px] font-semibold tracking-[0.16em] text-forest uppercase transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#d3a84c] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-honey focus-visible:ring-offset-2 focus-visible:ring-offset-forest'
                    >
                        Explore Collection
                        <FiArrowRight
                            size={16}
                            strokeWidth={1.8}
                            className='transition-transform duration-300 group-hover:translate-x-1'
                        />
                    </Link>
                </div>
            </section>
        </div>
    )
}

export default About
