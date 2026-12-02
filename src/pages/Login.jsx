import { useState } from 'react'
import { FiArrowRight, FiEye, FiEyeOff, FiLock, FiMail, FiShield } from 'react-icons/fi'
import { FcGoogle } from 'react-icons/fc'
import { LuLeaf } from 'react-icons/lu'
import { assets } from '../assets/assets'
import Title from '../components/Title'

const inputClass =
    'h-12 w-full rounded-xl border border-sand bg-ivory pl-11 pr-4 font-sans text-sm text-forest transition-all duration-200 placeholder:text-olive/50 hover:border-honey/70 focus:border-honey focus:outline-none focus:ring-2 focus:ring-honey/25'

const Login = () => {
    const [showPassword, setShowPassword] = useState(false)

    return (
        <section className='relative pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24'>
            <div aria-hidden='true' className='pointer-events-none absolute inset-0 overflow-hidden'>
                <div className='absolute -left-24 top-20 h-64 w-64 rounded-full bg-honey/10 blur-3xl' />
                <div className='absolute -right-24 bottom-10 h-72 w-72 rounded-full bg-forest/5 blur-3xl' />
            </div>

            <div className='relative mx-auto max-w-5xl'>
                <div className='grid overflow-hidden rounded-3xl border border-sand/70 bg-[#fbf8f1] shadow-[0_36px_90px_-64px_rgba(34,70,47,0.65)] lg:grid-cols-[0.92fr_1.08fr]'>
                    <div className='relative hidden overflow-hidden lg:block'>
                        <img
                            src={assets.heroImg}
                            alt=''
                            aria-hidden='true'
                            className='absolute inset-0 h-full w-full object-cover'
                        />
                        <div
                            aria-hidden='true'
                            className='absolute inset-0 bg-linear-to-t from-[#12291b]/95 via-forest/55 to-forest/15'
                        />

                        <div className='relative z-10 flex h-full flex-col justify-between p-9 xl:p-11'>
                            <div className='inline-flex w-fit items-center gap-2 rounded-full border border-ivory/20 bg-ivory/10 px-3.5 py-2 backdrop-blur-sm'>
                                <LuLeaf size={14} strokeWidth={1.6} aria-hidden='true' className='text-honey' />
                                <span className='font-sans text-[9px] font-semibold tracking-[0.22em] text-ivory uppercase'>
                                    Aryabhumi
                                </span>
                            </div>

                            <div>
                                <div className='flex items-center gap-3'>
                                    <span aria-hidden='true' className='h-px w-8 bg-honey' />
                                    <span className='font-sans text-[9px] font-semibold tracking-[0.26em] text-ivory/80 uppercase'>
                                        Purely rooted in nature
                                    </span>
                                </div>
                                <p className='mt-5 font-serif text-3xl leading-tight text-ivory xl:text-[2.6rem]'>
                                    Eat Natural,
                                    <br />
                                    <span className='italic text-[#efe3c4]'>Feel Healthy,</span>
                                    <br />
                                    Live Happy.
                                </p>
                                <p className='mt-4 max-w-xs font-sans text-sm leading-6 text-ivory/70'>
                                    Welcome back to wholesome foods made with care and rooted in tradition.
                                </p>
                            </div>

                            <div className='flex items-center gap-2 border-t border-ivory/15 pt-5'>
                                <FiShield
                                    size={14}
                                    strokeWidth={1.7}
                                    aria-hidden='true'
                                    className='shrink-0 text-honey'
                                />
                                <p className='font-sans text-[10px] tracking-[0.16em] text-ivory/70 uppercase'>
                                    Natural · Honest · Made with care
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className='p-6 sm:p-10 lg:p-10 xl:p-12'>
                        <div className='mx-auto w-full max-w-md'>
                            <div className='mb-7 flex items-center gap-3 lg:hidden'>
                                <span className='flex h-11 w-11 items-center justify-center rounded-full bg-honey/10 text-clay'>
                                    <LuLeaf size={18} strokeWidth={1.5} aria-hidden='true' />
                                </span>
                                <div>
                                    <p className='font-serif text-lg text-forest'>Aryabhumi</p>
                                    <p className='font-sans text-[8px] font-semibold tracking-[0.16em] text-olive uppercase'>
                                        Eat Natural · Feel Healthy · Live Happy
                                    </p>
                                </div>
                            </div>

                            <Title
                                as='h1'
                                eyebrow='Aryabhumi Account'
                                text1='Welcome'
                                text2='Back'
                                subtitle='Sign in to continue your Aryabhumi experience.'
                            />

                            <form onSubmit={(event) => event.preventDefault()} className='mt-8'>
                                <div>
                                    <label
                                        htmlFor='email'
                                        className='mb-2 block font-sans text-[11px] font-semibold tracking-[0.16em] text-forest uppercase'
                                    >
                                        Email Address
                                    </label>
                                    <div className='relative'>
                                        <FiMail
                                            size={16}
                                            strokeWidth={1.7}
                                            aria-hidden='true'
                                            className='pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-olive'
                                        />
                                        <input
                                            id='email'
                                            name='email'
                                            type='email'
                                            autoComplete='email'
                                            placeholder='you@example.com'
                                            required
                                            className={inputClass}
                                        />
                                    </div>
                                </div>

                                <div className='mt-5'>
                                    <label
                                        htmlFor='password'
                                        className='mb-2 block font-sans text-[11px] font-semibold tracking-[0.16em] text-forest uppercase'
                                    >
                                        Password
                                    </label>
                                    <div className='relative'>
                                        <FiLock
                                            size={16}
                                            strokeWidth={1.7}
                                            aria-hidden='true'
                                            className='pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-olive'
                                        />
                                        <input
                                            id='password'
                                            name='password'
                                            type={showPassword ? 'text' : 'password'}
                                            autoComplete='current-password'
                                            placeholder='Enter your password'
                                            required
                                            className={`${inputClass} pr-12`}
                                        />
                                        <button
                                            type='button'
                                            onClick={() => setShowPassword((visible) => !visible)}
                                            aria-label={showPassword ? 'Hide password' : 'Show password'}
                                            aria-pressed={showPassword}
                                            className='absolute top-1/2 right-1.5 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full text-olive transition-colors duration-200 hover:bg-honey/10 hover:text-forest focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-honey/50'
                                        >
                                            {showPassword ? (
                                                <FiEyeOff size={16} strokeWidth={1.7} aria-hidden='true' />
                                            ) : (
                                                <FiEye size={16} strokeWidth={1.7} aria-hidden='true' />
                                            )}
                                        </button>
                                    </div>
                                </div>

                                <div className='mt-5 flex flex-wrap items-center justify-between gap-3'>
                                    <label
                                        htmlFor='remember'
                                        className='group flex cursor-pointer items-center gap-2.5 font-sans text-sm text-olive transition-colors duration-200 hover:text-forest'
                                    >
                                        <span className='relative flex h-4 w-4 shrink-0 items-center justify-center'>
                                            <input
                                                id='remember'
                                                name='remember'
                                                type='checkbox'
                                                className='peer h-4 w-4 cursor-pointer appearance-none rounded border border-sand bg-ivory transition-colors duration-200 checked:border-honey checked:bg-honey focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-honey/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#fbf8f1]'
                                            />
                                            <svg
                                                aria-hidden='true'
                                                viewBox='0 0 12 12'
                                                className='pointer-events-none absolute h-3 w-3 text-forest opacity-0 transition-opacity duration-200 peer-checked:opacity-100'
                                            >
                                                <path
                                                    d='M2.2 6.2L4.7 8.7L9.8 3.4'
                                                    fill='none'
                                                    stroke='currentColor'
                                                    strokeWidth='1.8'
                                                    strokeLinecap='round'
                                                    strokeLinejoin='round'
                                                />
                                            </svg>
                                        </span>
                                        Remember me
                                    </label>

                                    <button
                                        type='button'
                                        className='font-sans text-sm font-medium text-clay underline decoration-clay/30 underline-offset-4 transition-colors duration-200 hover:text-forest focus-visible:text-forest focus-visible:outline-none'
                                    >
                                        Forgot password?
                                    </button>
                                </div>

                                <button
                                    type='submit'
                                    className='group mt-7 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-forest px-6 font-sans text-[11px] font-semibold tracking-[0.16em] text-ivory uppercase shadow-[0_14px_30px_-16px_rgba(34,70,47,0.85)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#1b3826] hover:shadow-[0_18px_34px_-14px_rgba(34,70,47,0.85)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-honey focus-visible:ring-offset-2 focus-visible:ring-offset-[#fbf8f1]'
                                >
                                    Sign In
                                    <FiArrowRight
                                        size={15}
                                        strokeWidth={1.8}
                                        aria-hidden='true'
                                        className='text-honey transition-transform duration-300 group-hover:translate-x-0.5'
                                    />
                                </button>
                            </form>

                            <div className='my-6 flex items-center gap-4'>
                                <span aria-hidden='true' className='h-px flex-1 bg-sand' />
                                <span className='font-sans text-[9px] font-semibold tracking-[0.26em] text-olive uppercase'>
                                    OR
                                </span>
                                <span aria-hidden='true' className='h-px flex-1 bg-sand' />
                            </div>

                            <button
                                type='button'
                                className='inline-flex h-12 w-full items-center justify-center gap-3 rounded-full border border-sand bg-ivory px-6 font-sans text-[11px] font-semibold tracking-[0.14em] text-forest transition-colors duration-300 hover:border-honey hover:bg-honey/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-honey/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#fbf8f1]'
                            >
                                <FcGoogle size={18} aria-hidden='true' />
                                Continue with Google
                            </button>

                            <p className='mt-7 text-center font-sans text-sm text-olive'>
                                Don&apos;t have an account?{' '}
                                <button
                                    type='button'
                                    className='font-semibold text-forest underline decoration-honey/60 underline-offset-4 transition-colors duration-200 hover:text-clay focus-visible:text-clay focus-visible:outline-none'
                                >
                                    Create Account
                                </button>
                            </p>

                            <p className='mt-6 flex items-center justify-center gap-2 border-t border-sand/60 pt-5 text-center font-sans text-[11px] leading-5 text-olive'>
                                <FiShield
                                    size={13}
                                    strokeWidth={1.7}
                                    aria-hidden='true'
                                    className='shrink-0 text-honey'
                                />
                                Secure sign-in · Your privacy is important to us.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Login
