import { useState } from 'react'
import { FiArrowRight, FiEye, FiEyeOff, FiLock, FiMail, FiShield, FiUser } from 'react-icons/fi'
import { LuLeaf } from 'react-icons/lu'
import Title from '../components/Title'

const inputBaseClass =
    'h-12 w-full rounded-xl border border-sand bg-ivory font-sans text-sm text-forest transition-all duration-200 placeholder:text-olive/50 hover:border-honey/70 focus:border-honey focus:outline-none focus:ring-2 focus:ring-honey/25'

const inputClass = `${inputBaseClass} pl-11 pr-4`
const passwordInputClass = `${inputBaseClass} pl-11 pr-12`

const primaryButtonClass =
    'group inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-forest px-6 font-sans text-[11px] font-semibold tracking-[0.16em] text-ivory uppercase shadow-[0_14px_30px_-16px_rgba(34,70,47,0.85)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#1b3826] hover:shadow-[0_18px_34px_-14px_rgba(34,70,47,0.85)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-honey focus-visible:ring-offset-2 focus-visible:ring-offset-[#fbf8f1]'

const Login = () => {
    const [currentState, setCurrentState] = useState('Login')
    const [loginData, setLoginData] = useState({
        email: '',
        password: '',
        remember: false,
    })
    const [signupData, setSignupData] = useState({
        fullName: '',
        email: '',
        password: '',
        confirmPassword: '',
    })
    const [showPassword, setShowPassword] = useState(false)
    const [showConfirmPassword, setShowConfirmPassword] = useState(false)

    const isLogin = currentState === 'Login'

    const switchForm = (nextState) => {
        setCurrentState(nextState)
        setShowPassword(false)
        setShowConfirmPassword(false)
    }

    const handleLoginChange = (event) => {
        const { name, value, type, checked } = event.target
        setLoginData((previous) => ({
            ...previous,
            [name]: type === 'checkbox' ? checked : value,
        }))
    }

    const handleSignupChange = (event) => {
        const { name, value } = event.target
        setSignupData((previous) => ({ ...previous, [name]: value }))
    }

    return (
        <section className='relative pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24'>
            <div aria-hidden='true' className='pointer-events-none absolute inset-0 overflow-hidden'>
                <div className='absolute top-12 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-honey/10 blur-3xl' />
                <div className='absolute -right-24 bottom-10 h-72 w-72 rounded-full bg-forest/5 blur-3xl' />
            </div>

            <div className='relative mx-auto w-full max-w-lg'>
                <div className='overflow-hidden rounded-3xl border border-sand/70 bg-[#fbf8f1] shadow-[0_36px_90px_-64px_rgba(34,70,47,0.65)]'>
                    <div
                        aria-hidden='true'
                        className='h-1 w-full bg-linear-to-r from-honey/0 via-honey/70 to-honey/0'
                    />

                    <div className='p-6 sm:p-9 lg:p-10'>
                        <div className='flex flex-col items-center text-center'>
                            <span className='flex h-11 w-11 items-center justify-center rounded-full bg-honey/10 text-clay'>
                                <LuLeaf size={19} strokeWidth={1.5} aria-hidden='true' />
                            </span>

                            <Title
                                align='center'
                                as='h1'
                                eyebrow={isLogin ? 'Aryabhumi Account' : 'Join Aryabhumi'}
                                text1={isLogin ? 'Welcome' : 'Create Your'}
                                text2={isLogin ? 'Back' : 'Account'}
                                subtitle={
                                    isLogin
                                        ? 'Sign in to continue your Aryabhumi experience.'
                                        : 'Join Aryabhumi and explore natural goodness.'
                                }
                                className='mt-5'
                            />
                        </div>

                        {isLogin ? (
                            <form
                                key='login-form'
                                onSubmit={(event) => event.preventDefault()}
                                className='animate-menu-drop mt-8'
                            >
                                <div>
                                    <label
                                        htmlFor='login-email'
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
                                            id='login-email'
                                            name='email'
                                            type='email'
                                            autoComplete='email'
                                            placeholder='you@example.com'
                                            value={loginData.email}
                                            onChange={handleLoginChange}
                                            required
                                            className={inputClass}
                                        />
                                    </div>
                                </div>

                                <div className='mt-5'>
                                    <label
                                        htmlFor='login-password'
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
                                            id='login-password'
                                            name='password'
                                            type={showPassword ? 'text' : 'password'}
                                            autoComplete='current-password'
                                            placeholder='Enter your password'
                                            value={loginData.password}
                                            onChange={handleLoginChange}
                                            required
                                            className={passwordInputClass}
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
                                        htmlFor='login-remember'
                                        className='group flex cursor-pointer items-center gap-2.5 font-sans text-sm text-olive transition-colors duration-200 hover:text-forest'
                                    >
                                        <span className='relative flex h-4 w-4 shrink-0 items-center justify-center'>
                                            <input
                                                id='login-remember'
                                                name='remember'
                                                type='checkbox'
                                                checked={loginData.remember}
                                                onChange={handleLoginChange}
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

                                <button type='submit' className={`${primaryButtonClass} mt-7`}>
                                    Sign In
                                    <FiArrowRight
                                        size={15}
                                        strokeWidth={1.8}
                                        aria-hidden='true'
                                        className='text-honey transition-transform duration-300 group-hover:translate-x-0.5'
                                    />
                                </button>

                                <p className='mt-7 text-center font-sans text-sm text-olive'>
                                    Don&apos;t have an account?{' '}
                                    <button
                                        type='button'
                                        onClick={() => switchForm('Sign Up')}
                                        className='font-semibold text-forest underline decoration-honey/60 underline-offset-4 transition-colors duration-200 hover:text-clay focus-visible:text-clay focus-visible:outline-none'
                                    >
                                        Create Account
                                    </button>
                                </p>
                            </form>
                        ) : (
                            <form
                                key='signup-form'
                                onSubmit={(event) => event.preventDefault()}
                                className='animate-menu-drop mt-8'
                            >
                                <div>
                                    <label
                                        htmlFor='signup-name'
                                        className='mb-2 block font-sans text-[11px] font-semibold tracking-[0.16em] text-forest uppercase'
                                    >
                                        Full Name
                                    </label>
                                    <div className='relative'>
                                        <FiUser
                                            size={16}
                                            strokeWidth={1.7}
                                            aria-hidden='true'
                                            className='pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-olive'
                                        />
                                        <input
                                            id='signup-name'
                                            name='fullName'
                                            type='text'
                                            autoComplete='name'
                                            placeholder='Aarav Sharma'
                                            value={signupData.fullName}
                                            onChange={handleSignupChange}
                                            required
                                            className={inputClass}
                                        />
                                    </div>
                                </div>

                                <div className='mt-5'>
                                    <label
                                        htmlFor='signup-email'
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
                                            id='signup-email'
                                            name='email'
                                            type='email'
                                            autoComplete='email'
                                            placeholder='you@example.com'
                                            value={signupData.email}
                                            onChange={handleSignupChange}
                                            required
                                            className={inputClass}
                                        />
                                    </div>
                                </div>

                                <div className='mt-5'>
                                    <label
                                        htmlFor='signup-password'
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
                                            id='signup-password'
                                            name='password'
                                            type={showPassword ? 'text' : 'password'}
                                            autoComplete='new-password'
                                            placeholder='Create a password'
                                            value={signupData.password}
                                            onChange={handleSignupChange}
                                            required
                                            className={passwordInputClass}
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

                                <div className='mt-5'>
                                    <label
                                        htmlFor='signup-confirm-password'
                                        className='mb-2 block font-sans text-[11px] font-semibold tracking-[0.16em] text-forest uppercase'
                                    >
                                        Confirm Password
                                    </label>
                                    <div className='relative'>
                                        <FiLock
                                            size={16}
                                            strokeWidth={1.7}
                                            aria-hidden='true'
                                            className='pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-olive'
                                        />
                                        <input
                                            id='signup-confirm-password'
                                            name='confirmPassword'
                                            type={showConfirmPassword ? 'text' : 'password'}
                                            autoComplete='new-password'
                                            placeholder='Re-enter your password'
                                            value={signupData.confirmPassword}
                                            onChange={handleSignupChange}
                                            required
                                            className={passwordInputClass}
                                        />
                                        <button
                                            type='button'
                                            onClick={() => setShowConfirmPassword((visible) => !visible)}
                                            aria-label={
                                                showConfirmPassword
                                                    ? 'Hide confirm password'
                                                    : 'Show confirm password'
                                            }
                                            aria-pressed={showConfirmPassword}
                                            className='absolute top-1/2 right-1.5 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full text-olive transition-colors duration-200 hover:bg-honey/10 hover:text-forest focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-honey/50'
                                        >
                                            {showConfirmPassword ? (
                                                <FiEyeOff size={16} strokeWidth={1.7} aria-hidden='true' />
                                            ) : (
                                                <FiEye size={16} strokeWidth={1.7} aria-hidden='true' />
                                            )}
                                        </button>
                                    </div>
                                </div>

                                <button type='submit' className={`${primaryButtonClass} mt-7`}>
                                    Create Account
                                    <FiArrowRight
                                        size={15}
                                        strokeWidth={1.8}
                                        aria-hidden='true'
                                        className='text-honey transition-transform duration-300 group-hover:translate-x-0.5'
                                    />
                                </button>

                                <p className='mt-7 text-center font-sans text-sm text-olive'>
                                    Already have an account?{' '}
                                    <button
                                        type='button'
                                        onClick={() => switchForm('Login')}
                                        className='font-semibold text-forest underline decoration-honey/60 underline-offset-4 transition-colors duration-200 hover:text-clay focus-visible:text-clay focus-visible:outline-none'
                                    >
                                        Login Here
                                    </button>
                                </p>
                            </form>
                        )}

                        <p className='mt-7 flex items-center justify-center gap-2 border-t border-sand/60 pt-5 text-center font-sans text-[11px] leading-5 text-olive'>
                            <FiShield
                                size={13}
                                strokeWidth={1.7}
                                aria-hidden='true'
                                className='shrink-0 text-honey'
                            />
                            {isLogin
                                ? 'Secure sign-in · Your privacy is important to us.'
                                : 'Secure account · Your privacy is important to us.'}
                        </p>
                    </div>
                </div>

                <p className='mt-6 text-center font-serif text-sm italic text-clay'>
                    Eat Natural, Feel Healthy, Live Happy.
                </p>
            </div>
        </section>
    )
}

export default Login
