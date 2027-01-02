import { useState } from 'react'
import {
    FiArrowRight,
    FiChevronDown,
    FiMail,
    FiMapPin,
    FiPhone,
    FiSend,
} from 'react-icons/fi'
import { LuLeaf } from 'react-icons/lu'
import { Link } from 'react-router-dom'
import { toast } from 'react-toastify'
import Title from '../components/Title'

// Add the real business details here when they are available. Until then,
// placeholders are shown without clickable links.
const CONTACT_DETAILS = {
    email: '',
    phone: '',
    address: '',
}

const CONTACT_PLACEHOLDERS = {
    email: 'hello@aryabhumi.com',
    phone: '+91 00000 00000',
    address: 'Location coming soon',
}

const contactCards = [
    {
        icon: FiMail,
        title: 'Email Us',
        value: CONTACT_DETAILS.email || CONTACT_PLACEHOLDERS.email,
        href: CONTACT_DETAILS.email ? `mailto:${CONTACT_DETAILS.email}` : null,
        description:
            'Questions about a product or your order? Send us a note and we will take a look.',
    },
    {
        icon: FiPhone,
        title: 'Call Us',
        value: CONTACT_DETAILS.phone || CONTACT_PLACEHOLDERS.phone,
        href: CONTACT_DETAILS.phone
            ? `tel:${CONTACT_DETAILS.phone.replace(/\s+/g, '')}`
            : null,
        description:
            'Prefer to talk? Our business phone line will be available here once configured.',
    },
    {
        icon: FiMapPin,
        title: 'Visit Us',
        value: CONTACT_DETAILS.address || CONTACT_PLACEHOLDERS.address,
        href: null,
        description: CONTACT_DETAILS.address
            ? 'Come by and say hello — we would love to meet you.'
            : 'Our business address will be shared here once it is available.',
    },
]

const faqs = [
    {
        question: 'How can I track my order?',
        answer:
            "You can check the status of an order from the Orders page at any time. If you need more help, message us with your order details and we'll guide you from there.",
    },
    {
        question: 'What is your return policy?',
        answer:
            'If you have a question about returning an item, contact us with your order details. Our team will explain the options available for your purchase.',
    },
    {
        question: 'How can I get help with a product?',
        answer:
            "Send us the product name and your question. We're happy to help with ingredients, usage, or choosing the right product for your needs.",
    },
]

const formHighlights = ['Product questions', 'Order support', 'General enquiries']

const fieldClass =
    'h-12 w-full rounded-xl border border-sand bg-ivory px-4 font-sans text-sm text-forest transition-all duration-200 placeholder:text-olive/50 hover:border-honey/70 focus:border-honey focus:outline-none focus:ring-2 focus:ring-honey/25'

const initialFormData = {
    fullName: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
}

const ContactField = ({ id, label, optional, className = '', ...inputProps }) => (
    <div className={className}>
        <label
            htmlFor={id}
            className='mb-2 flex items-center gap-1.5 font-sans text-[11px] font-semibold tracking-[0.16em] text-forest uppercase'
        >
            {label}
            {optional ? (
                <span className='font-sans text-[10px] font-normal tracking-[0.08em] text-olive normal-case'>
                    (optional)
                </span>
            ) : (
                <span aria-hidden='true' className='text-clay'>
                    *
                </span>
            )}
        </label>
        <input id={id} name={id} className={fieldClass} {...inputProps} />
    </div>
)

const Contact = () => {
    const [formData, setFormData] = useState(initialFormData)
    const [openFaq, setOpenFaq] = useState(0)

    const handleChange = (event) => {
        const { name, value } = event.target
        setFormData((previous) => ({ ...previous, [name]: value }))
    }

    const handleSubmit = (event) => {
        event.preventDefault()
        // Future integration point: send formData to the contact API here.
        toast.success('Message sent successfully. We will get back to you soon.')
        setFormData(initialFormData)
    }

    const toggleFaq = (index) => {
        setOpenFaq((current) => (current === index ? null : index))
    }

    return (
        <div className='pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24'>
            {/* Contact Hero */}
            <section
                aria-labelledby='contact-hero-heading'
                className='hero-surface relative overflow-hidden rounded-3xl border border-sand/70 px-6 py-12 sm:px-10 sm:py-14 lg:grid lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-12 lg:px-14 lg:py-16 xl:px-20'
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
                            Contact Aryabhumi
                        </span>
                    </div>

                    <h1
                        id='contact-hero-heading'
                        className='mt-6 font-serif text-4xl leading-tight tracking-tight text-forest sm:text-5xl lg:text-[3.25rem] xl:text-6xl'
                    >
                        Get in <span className='italic text-clay'>Touch</span>
                    </h1>

                    <p className='mt-6 max-w-lg font-sans text-sm leading-7 text-olive sm:text-base'>
                        We&apos;d love to hear from you. Whether you have a question about our
                        products, orders, or anything else, we&apos;re here to help.
                    </p>

                    <div className='mt-8 flex flex-wrap items-center gap-3 sm:gap-4'>
                        <a
                            href='#contact-form'
                            className='group inline-flex items-center gap-2 rounded-full bg-forest px-7 py-3.5 font-sans text-[11px] font-semibold tracking-[0.16em] text-ivory uppercase shadow-[0_14px_30px_-16px_rgba(34,70,47,0.85)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#1b3826] hover:shadow-[0_18px_34px_-14px_rgba(34,70,47,0.85)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-honey focus-visible:ring-offset-2 focus-visible:ring-offset-ivory'
                        >
                            Send a Message
                            <FiArrowRight
                                size={16}
                                strokeWidth={1.8}
                                className='transition-transform duration-300 group-hover:translate-x-1'
                            />
                        </a>
                        <a
                            href='#contact-info'
                            className='inline-flex items-center gap-2 rounded-full border border-forest/20 px-6 py-3.5 font-sans text-[11px] font-semibold tracking-[0.16em] text-forest uppercase transition-colors duration-300 hover:border-honey hover:bg-honey/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-honey/60 focus-visible:ring-offset-2 focus-visible:ring-offset-ivory'
                        >
                            Contact Details
                        </a>
                    </div>
                </div>

                <div className='relative z-10 mt-12 flex justify-center lg:mt-0 lg:justify-end'>
                    <div
                        aria-hidden='true'
                        className='relative flex h-64 w-64 items-center justify-center sm:h-72 sm:w-72 lg:h-80 lg:w-80'
                    >
                        <div className='absolute inset-0 rounded-full bg-honey/10' />
                        <div className='absolute inset-4 rounded-full border border-honey/30' />
                        <div className='absolute inset-9 rounded-full border border-sand/80 bg-ivory/40' />

                        <div className='relative flex h-28 w-28 items-center justify-center rounded-full bg-forest text-honey shadow-[0_24px_45px_-22px_rgba(34,70,47,0.8)] sm:h-32 sm:w-32'>
                            <LuLeaf size={52} strokeWidth={1.3} />
                        </div>

                        <div className='absolute left-0 top-4 flex items-center gap-2 rounded-full border border-sand bg-ivory/95 px-3.5 py-2 shadow-sm backdrop-blur-sm'>
                            <FiMail size={13} strokeWidth={1.7} className='text-clay' />
                            <span className='font-sans text-[9px] font-semibold tracking-[0.14em] text-forest uppercase'>
                                Questions welcome
                            </span>
                        </div>

                        <div className='absolute bottom-4 right-0 flex items-center gap-2 rounded-full border border-sand bg-ivory/95 px-3.5 py-2 shadow-sm backdrop-blur-sm'>
                            <FiSend size={13} strokeWidth={1.7} className='text-honey' />
                            <span className='font-sans text-[9px] font-semibold tracking-[0.14em] text-forest uppercase'>
                                Here to help
                            </span>
                        </div>

                        <span className='absolute right-7 top-10 h-2.5 w-2.5 rounded-full bg-honey' />
                        <span className='absolute bottom-10 left-8 h-2 w-2 rounded-full bg-clay/40' />
                    </div>
                </div>
            </section>

            {/* Contact Information */}
            <section
                id='contact-info'
                aria-labelledby='contact-info-heading'
                className='mt-10 scroll-mt-28 sm:mt-12'
            >
                <h2 id='contact-info-heading' className='sr-only'>
                    Contact information
                </h2>

                <div className='grid gap-5 md:grid-cols-3 sm:gap-6'>
                    {contactCards.map(({ icon: Icon, title, value, href, description }) => (
                        <article
                            key={title}
                            className='group flex h-full flex-col rounded-2xl border border-sand/70 bg-[#fbf8f1] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-honey/60 hover:shadow-[0_18px_40px_-28px_rgba(58,45,25,0.5)]'
                        >
                            <span className='inline-flex h-11 w-11 items-center justify-center rounded-full bg-honey/10 text-clay transition-colors duration-300 group-hover:bg-honey group-hover:text-forest'>
                                <Icon size={19} strokeWidth={1.6} aria-hidden='true' />
                            </span>

                            <h3 className='mt-5 font-serif text-xl text-forest'>{title}</h3>

                            {href ? (
                                <a
                                    href={href}
                                    className='mt-2 inline-block font-sans text-sm font-medium text-clay underline-offset-4 transition-colors duration-200 hover:text-forest hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-honey/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#fbf8f1]'
                                >
                                    {value}
                                </a>
                            ) : (
                                <p className='mt-2 font-sans text-sm font-medium text-forest'>
                                    {value}
                                </p>
                            )}

                            <p className='mt-3 font-sans text-sm leading-6 text-olive'>
                                {description}
                            </p>
                        </article>
                    ))}
                </div>
            </section>

            {/* Contact Form */}
            <section
                id='contact-form'
                aria-labelledby='contact-form-heading'
                className='mt-16 scroll-mt-28 sm:mt-20 lg:mt-24'
            >
                <div className='overflow-hidden rounded-3xl border border-sand/70 bg-[#fbf8f1] shadow-[0_24px_60px_-40px_rgba(58,45,25,0.45)]'>
                    <div className='grid lg:grid-cols-[0.82fr_1.18fr]'>
                        <div className='relative overflow-hidden bg-forest p-7 text-ivory sm:p-9 lg:p-10'>
                            <div
                                aria-hidden='true'
                                className='pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-honey/15 blur-3xl'
                            />
                            <div
                                aria-hidden='true'
                                className='pointer-events-none absolute -bottom-20 -left-16 h-48 w-48 rounded-full bg-ivory/5 blur-3xl'
                            />

                            <div className='relative'>
                                <div className='inline-flex items-center gap-3'>
                                    <span aria-hidden='true' className='h-px w-7 bg-honey' />
                                    <span className='font-sans text-[10px] font-semibold tracking-[0.28em] text-honey uppercase'>
                                        Send a message
                                    </span>
                                </div>

                                <h2
                                    id='contact-form-heading'
                                    className='mt-4 font-serif text-3xl leading-tight text-ivory sm:text-4xl'
                                >
                                    We&apos;d love to
                                    <span className='block italic text-honey'>hear from you</span>
                                </h2>

                                <p className='mt-5 max-w-sm font-sans text-sm leading-7 text-ivory/70'>
                                    Share a question, a thought, or a little feedback. Your message
                                    helps us make Aryabhumi better.
                                </p>

                                <ul className='mt-8 space-y-3'>
                                    {formHighlights.map((item) => (
                                        <li key={item} className='flex items-center gap-3'>
                                            <span
                                                aria-hidden='true'
                                                className='h-1.5 w-1.5 rounded-full bg-honey'
                                            />
                                            <span className='font-sans text-sm text-ivory/80'>
                                                {item}
                                            </span>
                                        </li>
                                    ))}
                                </ul>

                                <div className='mt-9 flex items-start gap-3 rounded-xl border border-ivory/15 bg-ivory/5 p-4'>
                                    <FiMail
                                        size={16}
                                        strokeWidth={1.6}
                                        className='mt-0.5 shrink-0 text-honey'
                                        aria-hidden='true'
                                    />
                                    <p className='font-sans text-xs leading-6 text-ivory/70'>
                                        Prefer email? You&apos;ll find our contact details just
                                        above.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <form onSubmit={handleSubmit} className='p-6 sm:p-8 lg:p-10'>
                            <div className='grid gap-5 sm:grid-cols-2'>
                                <ContactField
                                    id='fullName'
                                    label='Full Name'
                                    type='text'
                                    placeholder='Your full name'
                                    autoComplete='name'
                                    value={formData.fullName}
                                    onChange={handleChange}
                                    required
                                />

                                <ContactField
                                    id='email'
                                    label='Email Address'
                                    type='email'
                                    placeholder='you@example.com'
                                    autoComplete='email'
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                />

                                <ContactField
                                    id='phone'
                                    label='Phone Number'
                                    type='tel'
                                    placeholder='Your phone number'
                                    autoComplete='tel'
                                    inputMode='tel'
                                    optional
                                    value={formData.phone}
                                    onChange={handleChange}
                                />

                                <ContactField
                                    id='subject'
                                    label='Subject'
                                    type='text'
                                    placeholder='How can we help?'
                                    value={formData.subject}
                                    onChange={handleChange}
                                    required
                                />

                                <div className='sm:col-span-2'>
                                    <label
                                        htmlFor='message'
                                        className='mb-2 flex items-center gap-1.5 font-sans text-[11px] font-semibold tracking-[0.16em] text-forest uppercase'
                                    >
                                        Message
                                        <span aria-hidden='true' className='text-clay'>
                                            *
                                        </span>
                                    </label>
                                    <textarea
                                        id='message'
                                        name='message'
                                        rows={5}
                                        placeholder='Tell us a little more about your question or message...'
                                        value={formData.message}
                                        onChange={handleChange}
                                        required
                                        className='min-h-36 w-full resize-y rounded-xl border border-sand bg-ivory px-4 py-3 font-sans text-sm leading-6 text-forest transition-all duration-200 placeholder:text-olive/50 hover:border-honey/70 focus:border-honey focus:outline-none focus:ring-2 focus:ring-honey/25'
                                    />
                                </div>
                            </div>

                            <div className='mt-6 flex flex-col gap-4 border-t border-sand/60 pt-6 sm:flex-row sm:items-center sm:justify-between'>
                                <p className='font-sans text-xs leading-5 text-olive'>
                                    Fields marked <span className='text-clay'>*</span> are required.
                                </p>

                                <button
                                    type='submit'
                                    className='group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-forest px-7 font-sans text-[11px] font-semibold tracking-[0.16em] text-ivory uppercase transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#1b3826] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-honey focus-visible:ring-offset-2 focus-visible:ring-offset-[#fbf8f1]'
                                >
                                    Send Message
                                    <FiSend
                                        size={15}
                                        strokeWidth={1.8}
                                        className='text-honey transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5'
                                    />
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </section>

            {/* FAQ / Quick Help */}
            <section
                aria-labelledby='contact-faq-heading'
                className='mt-16 sm:mt-20 lg:mt-24'
            >
                <div className='grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start lg:gap-16'>
                    <div className='lg:sticky lg:top-28'>
                        <Title
                            id='contact-faq-heading'
                            eyebrow='Quick help'
                            text1='How Can We'
                            text2='Help?'
                            subtitle='A few quick answers to the questions we hear most often.'
                        />

                        <a
                            href='#contact-form'
                            className='group mt-6 inline-flex items-center gap-2 border-b border-forest/30 pb-1 font-sans text-[11px] font-semibold tracking-[0.18em] text-forest uppercase transition-colors duration-300 hover:border-honey hover:text-clay focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-honey focus-visible:ring-offset-4 focus-visible:ring-offset-ivory'
                        >
                            Still have a question? Message us
                            <FiArrowRight
                                size={15}
                                strokeWidth={1.8}
                                className='text-honey transition-transform duration-300 group-hover:translate-x-1'
                            />
                        </a>
                    </div>

                    <div className='space-y-3'>
                        {faqs.map((faq, index) => {
                            const isOpen = openFaq === index
                            const panelId = `faq-panel-${index}`
                            const buttonId = `faq-button-${index}`

                            return (
                                <div
                                    key={faq.question}
                                    className={`overflow-hidden rounded-2xl border transition-colors duration-300 ${
                                        isOpen
                                            ? 'border-honey/60 bg-ivory'
                                            : 'border-sand/70 bg-[#fbf8f1]'
                                    }`}
                                >
                                    <h3>
                                        <button
                                            id={buttonId}
                                            type='button'
                                            onClick={() => toggleFaq(index)}
                                            aria-expanded={isOpen}
                                            aria-controls={panelId}
                                            className='flex w-full items-center justify-between gap-4 px-5 py-5 text-left transition-colors duration-200 hover:bg-honey/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-honey/60'
                                        >
                                            <span className='font-serif text-lg leading-snug text-forest sm:text-xl'>
                                                {faq.question}
                                            </span>
                                            <span
                                                aria-hidden='true'
                                                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                                                    isOpen
                                                        ? 'bg-honey text-forest'
                                                        : 'border border-sand text-olive'
                                                }`}
                                            >
                                                <FiChevronDown
                                                    size={16}
                                                    strokeWidth={1.8}
                                                    className={`transition-transform duration-300 ${
                                                        isOpen ? 'rotate-180' : ''
                                                    }`}
                                                />
                                            </span>
                                        </button>
                                    </h3>

                                    <div
                                        id={panelId}
                                        role='region'
                                        aria-labelledby={buttonId}
                                        aria-hidden={!isOpen}
                                        className={`disclosure ${isOpen ? 'disclosure-open' : ''}`}
                                    >
                                        <div>
                                            <p className='px-5 pb-5 font-sans text-sm leading-7 text-olive'>
                                                {faq.answer}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                </div>
            </section>

            {/* Closing CTA */}
            <section
                aria-labelledby='contact-cta-heading'
                className='relative mt-16 overflow-hidden rounded-3xl border border-sand/70 bg-linear-to-br from-[#f7f2e6] via-[#f2ead7] to-[#e9dcc0] px-6 py-14 text-center sm:mt-20 sm:px-10 sm:py-16 lg:mt-24'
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

                <div className='relative mx-auto max-w-2xl'>
                    <div className='flex items-center justify-center gap-3'>
                        <span aria-hidden='true' className='h-px w-7 bg-honey sm:w-9' />
                        <span className='font-sans text-[10px] font-semibold tracking-[0.28em] text-clay uppercase'>
                            We&apos;re here for you
                        </span>
                        <span aria-hidden='true' className='h-px w-7 bg-honey sm:w-9' />
                    </div>

                    <h2
                        id='contact-cta-heading'
                        className='mt-5 font-serif text-3xl leading-tight tracking-tight text-forest sm:text-4xl lg:text-5xl'
                    >
                        We&apos;re Always{' '}
                        <span className='italic text-clay'>Happy to Help</span>
                    </h2>

                    <p className='mx-auto mt-5 max-w-xl font-sans text-sm leading-7 text-olive sm:text-base'>
                        Have a look around our collection, and if something catches your eye,
                        we&apos;re only a message away.
                    </p>

                    <Link
                        to='/collection'
                        className='group mt-8 inline-flex items-center gap-2 rounded-full bg-forest px-7 py-3.5 font-sans text-[11px] font-semibold tracking-[0.16em] text-ivory uppercase shadow-[0_14px_30px_-16px_rgba(34,70,47,0.85)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#1b3826] hover:shadow-[0_18px_34px_-14px_rgba(34,70,47,0.85)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-honey focus-visible:ring-offset-2 focus-visible:ring-offset-ivory'
                    >
                        Explore Collection
                        <FiArrowRight
                            size={16}
                            strokeWidth={1.8}
                            className='text-honey transition-transform duration-300 group-hover:translate-x-1'
                        />
                    </Link>
                </div>
            </section>
        </div>
    )
}

export default Contact
