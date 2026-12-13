import { useContext, useState } from 'react'
import { FiArrowRight, FiEye, FiEyeOff, FiLock, FiMail, FiShield, FiUser } from 'react-icons/fi'
import { LuLeaf } from 'react-icons/lu'
import { useLocation } from 'react-router-dom'
import Title from '../components/Title'
import { ShopContext } from '../context/ShopContext'

const inputBaseClass =
    'h-12 w-full rounded-xl border border-sand bg-ivory font-sans text-sm text-forest transition-all duration-200 placeholder:text-olive/50 hover:border-honey/70 focus:border-honey focus:outline-none focus:ring-2 focus:ring-honey/25'

const inputClass = `${inputBaseClass} pl-11 pr-4`
const passwordInputClass = `${inputBaseClass} pl-11 pr-12`

const labelClass =
    'mb-2 block font-sans text-[11px] font-semibold tracking-[0.16em] text-forest uppercase'

const iconClass = 'pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-olive'

const toggleButtonClass =
    'absolute top-1/2 right-1.5 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full text-olive transition-colors duration-200 hover:bg-honey/10 hover:text-forest focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-honey/50'

const primaryButtonClass =
    'group inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-forest px-6 font-sans text-[11px] font-semibold tracking-[0.16em] text-ivory uppercase shadow-[0_14px_30px_-16px_rgba(34,70,47,0.85)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#1b3826] hover:shadow-[0_18px_34px_-14px_rgba(34,70,47,0.85)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-honey focus-visible:ring-offset-2 focus-visible:ring-offset-[#fbf8f1]'

const switchButtonClass =
    'font-semibold text-forest underline decoration-honey/60 underline-offset-4 transition-colors duration-200 hover:text-clay focus-visible:text-clay focus-visible:outline-none'

const Field = ({ id, label, icon: Icon, className = '', ...inputProps }) => (
    <div className={className}>
        <label htmlFor={id} className={labelClass}>
            {label}
        </label>
        <div className='relative'>
            <Icon size={16} strokeWidth={1.7} aria-hidden='true' className={iconClass} />
            <input id={id} className={inputClass} {...inputProps} />
        </div>
    </div>
)

const PasswordField = ({
    id,
    label,
    icon: Icon,
    visible,
    onToggle,
    visibilityLabel = 'password',
    className = '',
    ...inputProps
}) => (
    <div className={className}>
        <label htmlFor={id} className={labelClass}>
            {label}
        </label>
        <div className='relative'>
            <Icon size={16} strokeWidth={1.7} aria-hidden='true' className={iconClass} />
            <input
                id={id}
                type={visible ? 'text' : 'password'}
                className={passwordInputClass}
                {...inputProps}
            />
            <button
                type='button'
                onClick={onToggle}
                aria-label={visible ? `Hide ${visibilityLabel}` : `Show ${visibilityLabel}`}
                aria-pressed={visible}
                className={toggleButtonClass}
            >
                {visible ? (
                    <FiEyeOff size={16} strokeWidth={1.7} aria-hidden='true' />
                ) : (
                    <FiEye size={16} strokeWidth={1.7} aria-hidden='true' />
                )}
            </button>
        </div>
    </div>
)

const Login = () => {
    const { login, signup, navigate } = useContext(ShopContext)
    const location = useLocation()

    const [currentState, setCurrentState] = useState('Login')
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
        remember: false,
    })
    const [showPassword, setShowPassword] = useState(false)
    const [showConfirmPassword, setShowConfirmPassword] = useState(false)
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [error, setError] = useState('')

    const isLogin = currentState === 'Login'

    const handleChange = (event) => {
        const { name, value, type, checked } = event.target
        setFormData((previous) => ({
            ...previous,
            [name]: type === 'checkbox' ? checked : value,
        }))
    }

    const switchForm = () => {
        setCurrentState(isLogin ? 'Sign Up' : 'Login')
        setError('')
        setShowPassword(false)
        setShowConfirmPassword(false)
    }

    const handleSubmit = async (event) => {
        event.preventDefault()
        if (isSubmitting) return

        setError('')

        const email = formData.email.trim()
        const password = formData.password

        if (!isLogin) {
            if (!formData.name.trim()) {
                setError('Please enter your full name.')
                return
            }
            if (password.length < 8) {
                setError('Password must be at least 8 characters long.')
                return
            }
            if (password !== formData.confirmPassword) {
                setError('Passwords do not match.')
                return
            }
        }

        setIsSubmitting(true)

        try {
            if (isLogin) {
                await login(email, password, formData.remember)
            } else {
                await signup(formData.name.trim(), email, password)
            }

            // Return to the page the user originally asked for, if any.
            const from = location.state?.from
            navigate(from ? `${from.pathname}${from.search || ''}` : '/', { replace: true })
        } catch (requestError) {
            setError(
                requestError.response?.data?.message
                    || requestError.response?.data?.error
                    || (requestError.request
                        ? 'Unable to reach the server. Please check your connection and try again.'
                        : requestError.message)
                    || 'Something went wrong. Please try again.'
            )
        } finally {
            setIsSubmitting(false)
        }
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

                        {error && (
                            <p
                                role='alert'
                                className='mt-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 font-sans text-[13px] leading-relaxed text-red-700'
                            >
                                {error}
                            </p>
                        )}

                        <form
                            key={isLogin ? 'login-form' : 'signup-form'}
                            onSubmit={handleSubmit}
                            className='animate-menu-drop mt-8'
                        >
                            {!isLogin && (
                                <Field
                                    id='signup-name'
                                    name='name'
                                    type='text'
                                    autoComplete='name'
                                    label='Full Name'
                                    placeholder='Aarav Sharma'
                                    icon={FiUser}
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                />
                            )}

                            <Field
                                id={isLogin ? 'login-email' : 'signup-email'}
                                className={isLogin ? '' : 'mt-5'}
                                name='email'
                                type='email'
                                autoComplete='email'
                                label='Email Address'
                                placeholder='you@example.com'
                                icon={FiMail}
                                value={formData.email}
                                onChange={handleChange}
                                required
                            />

                            <PasswordField
                                className='mt-5'
                                id={isLogin ? 'login-password' : 'signup-password'}
                                name='password'
                                autoComplete={isLogin ? 'current-password' : 'new-password'}
                                label='Password'
                                placeholder={isLogin ? 'Enter your password' : 'Create a password'}
                                icon={FiLock}
                                value={formData.password}
                                onChange={handleChange}
                                visible={showPassword}
                                onToggle={() => setShowPassword((visible) => !visible)}
                                required
                            />

                            {!isLogin && (
                                <PasswordField
                                    className='mt-5'
                                    id='signup-confirm-password'
                                    name='confirmPassword'
                                    autoComplete='new-password'
                                    label='Confirm Password'
                                    placeholder='Re-enter your password'
                                    icon={FiLock}
                                    value={formData.confirmPassword}
                                    onChange={handleChange}
                                    visible={showConfirmPassword}
                                    onToggle={() => setShowConfirmPassword((visible) => !visible)}
                                    visibilityLabel='confirm password'
                                    required
                                />
                            )}

                            {isLogin && (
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
                                                checked={formData.remember}
                                                onChange={handleChange}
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
                            )}

                            <button
                                type='submit'
                                disabled={isSubmitting}
                                className={`${primaryButtonClass} mt-7 disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0`}
                            >
                                {isSubmitting ? (
                                    <>
                                        <span
                                            aria-hidden='true'
                                            className='h-4 w-4 animate-spin rounded-full border-2 border-ivory/40 border-t-ivory'
                                        />
                                        {isLogin ? 'Signing In...' : 'Creating Account...'}
                                    </>
                                ) : (
                                    <>
                                        {isLogin ? 'Sign In' : 'Create Account'}
                                        <FiArrowRight
                                            size={15}
                                            strokeWidth={1.8}
                                            aria-hidden='true'
                                            className='text-honey transition-transform duration-300 group-hover:translate-x-0.5'
                                        />
                                    </>
                                )}
                            </button>

                            <p className='mt-7 text-center font-sans text-sm text-olive'>
                                {isLogin ? (
                                    <>
                                        Don&apos;t have an account?{' '}
                                        <button
                                            type='button'
                                            onClick={switchForm}
                                            className={switchButtonClass}
                                        >
                                            Create Account
                                        </button>
                                    </>
                                ) : (
                                    <>
                                        Already have an account?{' '}
                                        <button
                                            type='button'
                                            onClick={switchForm}
                                            className={switchButtonClass}
                                        >
                                            Login Here
                                        </button>
                                    </>
                                )}
                            </p>
                        </form>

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
