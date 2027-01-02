import { useState } from 'react'
import { FiArrowRight, FiMail } from 'react-icons/fi'
import { toast } from 'react-toastify'
import Title from './Title'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const NewsLetterBox = () => {
    const [email, setEmail] = useState('')

    const handleSubmit = (event) => {
        event.preventDefault()

        const trimmedEmail = email.trim()

        if (!trimmedEmail) {
            toast.error('Please enter your email address.')
            return
        }

        if (!EMAIL_PATTERN.test(trimmedEmail)) {
            toast.error('Please enter a valid email address.')
            return
        }

        toast.success("Thank you for subscribing! We'll keep you updated.")
        setEmail('')
    }

    return (
        <section
            aria-labelledby='newsletter-heading'
            className='mb-16 sm:mb-20 lg:mb-24'
        >
            <div className='relative overflow-hidden rounded-3xl border border-sand/70 bg-linear-to-br from-[#f7f2e6] via-ivory to-[#efe6d4] px-6 py-12 sm:px-10 sm:py-14 lg:px-16 lg:py-16'>
                <div
                    aria-hidden='true'
                    className='pointer-events-none absolute -top-20 right-0 h-56 w-56 rounded-full bg-honey/10 blur-3xl'
                />
                <div
                    aria-hidden='true'
                    className='pointer-events-none absolute -bottom-24 left-0 h-56 w-56 rounded-full bg-forest/5 blur-3xl'
                />

                <div className='relative mx-auto max-w-2xl text-center'>
                    <Title
                        id='newsletter-heading'
                        align='center'
                        eyebrow='Stay Connected'
                        text1='Subscribe Now &'
                        text2='Get 10% Off'
                        subtitle='Join the Aryabhumi family for thoughtful updates, seasonal offers, and stories from our natural kitchen.'
                    />

                    <form onSubmit={handleSubmit} noValidate className='mt-8 sm:mt-10'>
                        <label htmlFor='newsletter-email' className='sr-only'>
                            Email address
                        </label>

                        <div className='flex flex-col gap-3 sm:flex-row sm:items-stretch sm:gap-0'>
                            <div className='relative flex-1'>
                                <FiMail
                                    size={18}
                                    strokeWidth={1.5}
                                    aria-hidden='true'
                                    className='pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-honey'
                                />
                                <input
                                    id='newsletter-email'
                                    name='email'
                                    type='email'
                                    inputMode='email'
                                    autoComplete='email'
                                    placeholder='Enter your email address'
                                    value={email}
                                    onChange={(event) => setEmail(event.target.value)}
                                    className='h-12 w-full rounded-full border border-sand bg-ivory/80 pl-11 pr-4 font-sans text-sm text-forest placeholder:text-olive/60 transition-colors duration-300 focus:border-honey focus:outline-none focus:ring-2 focus:ring-honey/20 sm:h-12 sm:rounded-r-none sm:border-r-0'
                                />
                            </div>

                            <button
                                type='submit'
                                className='group inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-forest px-7 font-sans text-[11px] font-semibold tracking-[0.16em] text-ivory uppercase transition-all duration-300 hover:bg-[#1b3826] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-honey focus-visible:ring-offset-2 focus-visible:ring-offset-ivory sm:h-12 sm:rounded-l-none sm:px-8'
                            >
                                Subscribe
                                <FiArrowRight
                                    size={15}
                                    strokeWidth={1.8}
                                    aria-hidden='true'
                                    className='text-honey transition-transform duration-300 group-hover:translate-x-1'
                                />
                            </button>
                        </div>

                        <p className='mt-3 font-sans text-xs leading-5 text-olive/80'>
                            By subscribing, you agree to receive updates from Aryabhumi. No spam, just natural goodness.
                        </p>
                    </form>
                </div>
            </div>
        </section>
    )
}

export default NewsLetterBox