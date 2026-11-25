import { FiAward, FiHeadphones, FiRefreshCcw } from 'react-icons/fi'

const policies = [
    {
        icon: FiRefreshCcw,
        title: '7 Days Return Policy',
        description: 'Easy returns within 7 days, so you can shop with confidence and peace of mind.',
    },
    {
        icon: FiAward,
        title: 'Customer Satisfaction',
        description: 'We are committed to quality in every product, crafted to meet the standards you deserve.',
    },
    {
        icon: FiHeadphones,
        title: 'Best Customer Support',
        description: 'Our friendly team is here to help, offering reliable support whenever you need it.',
    },
]

const OurPolicy = () => {
    return (
        <section
            aria-labelledby='our-policy-heading'
            className='border-t border-sand/60 py-14 sm:py-16 lg:py-20'
        >
            <h2 id='our-policy-heading' className='sr-only'>
                Our Policies
            </h2>

            <div className='grid grid-cols-1 gap-10 sm:grid-cols-3 sm:gap-6 lg:gap-10'>
                {policies.map(({ icon: Icon, title, description }) => (
                    <div
                        key={title}
                        className='group flex flex-col items-center px-4 text-center'
                    >
                        <div className='flex h-14 w-14 items-center justify-center rounded-full border border-sand/80 bg-honey/10 text-clay transition-all duration-300 group-hover:border-honey/50 group-hover:bg-honey/15 group-hover:text-forest'>
                            <Icon size={24} strokeWidth={1.5} aria-hidden='true' />
                        </div>

                        <h3 className='mt-5 font-serif text-lg leading-snug text-forest sm:text-[1.15rem]'>
                            {title}
                        </h3>

                        <p className='mt-2 max-w-xs font-sans text-sm leading-6 text-olive'>
                            {description}
                        </p>
                    </div>
                ))}
            </div>
        </section>
    )
}

export default OurPolicy