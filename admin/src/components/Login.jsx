import { useState } from 'react'
import { assets } from '../assets/assets'
import {
  ArrowRight,
  Eye,
  EyeOff,
  Lock,
  Mail,
  ShieldCheck,
} from './icons'
import axios from 'axios'
import { backendUrl } from '../App'

const inputBaseClass =
  'h-12 w-full rounded-xl border border-sand bg-cream/40 pl-11 text-sm text-brown transition-all duration-200 placeholder:text-brown/35 hover:border-sage/40 focus:border-sage focus:bg-white focus:outline-none focus:ring-2 focus:ring-sage/20'

const emailInputClass = `${inputBaseClass} pr-4`
const passwordInputClass = `${inputBaseClass} pr-12`

const year = new Date().getFullYear()

const Login = ({ setToken }) => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    remember: false,
  })
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target
    setFormData((current) => ({
      ...current,
      [name]: type === 'checkbox' ? checked : value,
    }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')

    if (!formData.email.trim() || !formData.password) {
      setError('Please enter your email and password.')
      return
    }

    try {
      setIsLoading(true)
      const response = await axios.post(`${backendUrl}/api/user/admin`, {
        email: formData.email.trim(),
        password: formData.password,
      })

      if (response.data.success) {
        const storage = formData.remember ? localStorage : sessionStorage
        localStorage.removeItem('adminToken')
        sessionStorage.removeItem('adminToken')
        storage.setItem('adminToken', response.data.token)
        setToken(response.data.token)
      } else {
        setError(response.data.message || 'Invalid credentials!')
      }
    } catch (requestError) {
      setError(
        requestError.response?.data?.message ||
          'Unable to reach the server. Please try again.'
      )
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <section className='admin-login-surface relative flex min-h-screen items-center justify-center overflow-hidden px-4 py-10 sm:px-6 sm:py-14 lg:py-16'>
      <div
        aria-hidden='true'
        className='admin-login-dots pointer-events-none absolute inset-0 opacity-60'
      />
      <div
        aria-hidden='true'
        className='pointer-events-none absolute -top-28 -left-24 h-80 w-80 rounded-full bg-sage/10 blur-3xl'
      />
      <div
        aria-hidden='true'
        className='pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-honey/10 blur-3xl'
      />

      <div className='animate-login-rise relative w-full max-w-md'>
        <div className='flex items-center justify-center gap-3'>
          <img
            src={assets.logo}
            alt='Aryabhumi'
            className='h-14 w-auto object-contain'
          />
          <span aria-hidden='true' className='h-9 w-px bg-sand' />
          <div className='text-left leading-none'>
            <p className='font-serif text-xl font-semibold tracking-[0.01em] text-brown'>
              Aryabhumi
            </p>
            <p className='mt-1.5 text-[9px] font-semibold uppercase tracking-[0.24em] text-sage-deep'>
              Admin Panel
            </p>
          </div>
        </div>

        <div className='relative mt-8 overflow-hidden rounded-3xl border border-sand/70 bg-white shadow-[0_36px_80px_-46px_rgba(61,47,36,0.45)]'>
          <div
            aria-hidden='true'
            className='h-1 w-full bg-linear-to-r from-honey/0 via-honey/70 to-honey/0'
          />

          <div className='px-5 py-7 sm:px-8 sm:py-9'>
            <div className='flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-sage-deep'>
              <span className='flex h-7 w-7 items-center justify-center rounded-full bg-sage/10 text-sage-deep'>
                <ShieldCheck size={14} strokeWidth={1.8} />
              </span>
              Secure admin access
            </div>

            <h1 className='mt-4 font-serif text-2xl text-brown sm:text-3xl'>
              Welcome Back
            </h1>
            <p className='mt-2 text-sm leading-relaxed text-brown/60'>
              Sign in to access your Aryabhumi administration dashboard.
            </p>

            {error && (
              <p
                role='alert'
                className='mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-[13px] leading-relaxed text-red-700'
              >
                {error}
              </p>
            )}

            <form onSubmit={handleSubmit} className='mt-7'>
              <div>
                <label
                  htmlFor='admin-email'
                  className='mb-2 block text-[10px] font-semibold uppercase tracking-[0.16em] text-brown/70 sm:text-[11px]'
                >
                  Email Address
                </label>
                <div className='relative'>
                  <Mail
                    size={17}
                    strokeWidth={1.7}
                    className='pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-sage-deep'
                  />
                  <input
                    id='admin-email'
                    name='email'
                    type='email'
                    autoComplete='email'
                    placeholder='Enter your admin email'
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className={emailInputClass}
                  />
                </div>
              </div>

              <div className='mt-5'>
                <label
                  htmlFor='admin-password'
                  className='mb-2 block text-[10px] font-semibold uppercase tracking-[0.16em] text-brown/70 sm:text-[11px]'
                >
                  Password
                </label>
                <div className='relative'>
                  <Lock
                    size={17}
                    strokeWidth={1.7}
                    className='pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-sage-deep'
                  />
                  <input
                    id='admin-password'
                    name='password'
                    type={showPassword ? 'text' : 'password'}
                    autoComplete='current-password'
                    placeholder='Enter your password'
                    value={formData.password}
                    onChange={handleChange}
                    required
                    className={passwordInputClass}
                  />
                  <button
                    type='button'
                    onClick={() => setShowPassword((visible) => !visible)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    aria-pressed={showPassword}
                    className='absolute top-1/2 right-1.5 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full text-brown/45 transition-colors duration-200 hover:bg-sage/10 hover:text-sage-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage/35'
                  >
                    {showPassword ? (
                      <EyeOff size={17} strokeWidth={1.7} />
                    ) : (
                      <Eye size={17} strokeWidth={1.7} />
                    )}
                  </button>
                </div>
              </div>

              <div className='mt-5 flex flex-wrap items-center justify-between gap-3'>
                <label
                  htmlFor='admin-remember'
                  className='group flex cursor-pointer items-center gap-2.5 text-[13px] text-brown/65 transition-colors duration-200 hover:text-brown'
                >
                  <span className='relative flex h-4 w-4 shrink-0 items-center justify-center'>
                    <input
                      id='admin-remember'
                      name='remember'
                      type='checkbox'
                      checked={formData.remember}
                      onChange={handleChange}
                      className='peer h-4 w-4 cursor-pointer appearance-none rounded border border-sand bg-cream transition-colors duration-200 checked:border-sage-deep checked:bg-sage-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage/40 focus-visible:ring-offset-2 focus-visible:ring-offset-white'
                    />
                    <svg
                      aria-hidden='true'
                      viewBox='0 0 12 12'
                      className='pointer-events-none absolute h-3 w-3 text-white opacity-0 transition-opacity duration-200 peer-checked:opacity-100'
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
                  className='text-[13px] font-medium text-clay underline decoration-clay/30 underline-offset-4 transition-colors duration-200 hover:text-brown focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage/35 focus-visible:ring-offset-2 focus-visible:ring-offset-white'
                >
                  Forgot password?
                </button>
              </div>

              <button
                type='submit'
                disabled={isLoading}
                className='group mt-7 inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-sage-deep px-6 text-[11px] font-semibold uppercase tracking-[0.16em] text-cream shadow-[0_16px_30px_-18px_rgba(79,96,69,0.9)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-sage-dark hover:shadow-[0_20px_34px_-16px_rgba(79,96,69,0.85)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-honey focus-visible:ring-offset-2 focus-visible:ring-offset-white disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0 disabled:hover:bg-sage-deep'
              >
                {isLoading ? (
                  <>
                    <span className='h-4 w-4 animate-spin rounded-full border-2 border-cream/40 border-t-cream' />
                    Signing In...
                  </>
                ) : (
                  <>
                    Sign In to Dashboard
                    <ArrowRight
                      size={16}
                      strokeWidth={1.9}
                      className='text-honey transition-transform duration-200 group-hover:translate-x-0.5'
                    />
                  </>
                )}
              </button>
            </form>

            <p className='mt-5 flex items-center justify-center gap-2 border-t border-sand/60 pt-4 text-[11px] text-brown/45'>
              <ShieldCheck
                size={13}
                strokeWidth={1.7}
                className='shrink-0 text-honey'
              />
              Protected access for Aryabhumi administrators
            </p>
          </div>
        </div>

        <footer className='mt-7 text-center'>
          <p className='font-serif text-sm text-brown/70'>Aryabhumi Admin Panel</p>
          <p className='mt-1 text-[11px] tracking-wide text-brown/40'>
            &copy; {year} Aryabhumi. All rights reserved.
          </p>
        </footer>
      </div>
    </section>
  )
}

export default Login
