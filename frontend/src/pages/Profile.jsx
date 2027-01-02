import { useContext, useEffect, useState } from 'react'
import axios from 'axios'
import { FiArrowRight, FiMail, FiPackage, FiShield, FiShoppingBag, FiUser } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import { toast } from 'react-toastify'
import Title from '../components/Title'
import { ShopContext } from '../context/ShopContext'

const detailRowClass = 'flex items-start gap-3 border-b border-sand/60 py-4 last:border-b-0'

const Profile = () => {
    const { token, backendUrl } = useContext(ShopContext)
    const [profile, setProfile] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
        let cancelled = false

        const loadProfile = async () => {
            try {
                setLoading(true)
                setError('')

                const response = await axios.get(backendUrl + '/api/user/profile', {
                    headers: { token },
                })

                if (cancelled) return

                if (response.data.success) {
                    setProfile(response.data.user)
                } else {
                    const message = response.data.message || 'Unable to load your profile.'
                    setError(message)
                    toast.error(message)
                }
            } catch (requestError) {
                if (!cancelled) {
                    const message = requestError.response?.data?.message || 'Unable to reach the server. Please try again.'
                    setError(message)
                    toast.error(message)
                }
            } finally {
                if (!cancelled) setLoading(false)
            }
        }

        loadProfile()

        return () => {
            cancelled = true
        }
    }, [token, backendUrl])

    return (
        <section className='pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24'>
            <Title
                eyebrow='Your Account'
                text1='My'
                text2='Profile'
                subtitle='View the details linked to your Aryabhumi account.'
            />

            {loading ? (
                <div className='mt-10 rounded-3xl border border-sand/70 bg-[#fbf8f1] px-6 py-14 text-center'>
                    <p className='font-sans text-sm tracking-[0.14em] text-olive uppercase'>
                        Loading your profile...
                    </p>
                </div>
            ) : error ? (
                <div className='mt-10 rounded-3xl border border-sand/70 bg-[#fbf8f1] px-6 py-14 text-center'>
                    <p className='font-serif text-2xl text-forest'>We could not load your profile</p>
                    <p className='mx-auto mt-3 max-w-md font-sans text-sm leading-6 text-olive' role='alert'>
                        {error}
                    </p>
                    <Link
                        to='/login'
                        className='mt-8 inline-flex items-center justify-center rounded-full bg-forest px-7 py-3 font-sans text-[11px] font-semibold tracking-[0.14em] text-ivory uppercase transition-colors duration-300 hover:bg-[#1b3826] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-honey focus-visible:ring-offset-2 focus-visible:ring-offset-[#fbf8f1]'
                    >
                        Back to Login
                    </Link>
                </div>
            ) : (
                <div className='mt-10 grid gap-6 lg:grid-cols-[minmax(0,1fr)_340px] lg:items-start'>
                    <div className='rounded-3xl border border-sand/70 bg-[#fbf8f1] p-6 shadow-[0_24px_60px_-54px_rgba(34,70,47,0.45)] sm:p-8'>
                        <div className='flex items-center gap-4'>
                            <span
                                aria-hidden='true'
                                className='flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-honey/15 font-serif text-2xl text-forest'
                            >
                                {profile?.name?.trim().charAt(0).toUpperCase() || 'A'}
                            </span>
                            <div className='min-w-0'>
                                <p className='font-sans text-[10px] font-semibold tracking-[0.2em] text-clay uppercase'>
                                    Aryabhumi Customer
                                </p>
                                <h2 className='mt-1 truncate font-serif text-2xl text-forest'>
                                    {profile?.name}
                                </h2>
                            </div>
                        </div>

                        <dl className='mt-6 border-t border-sand/60'>
                            <div className={detailRowClass}>
                                <FiUser
                                    size={16}
                                    strokeWidth={1.6}
                                    aria-hidden='true'
                                    className='mt-0.5 shrink-0 text-honey'
                                />
                                <div>
                                    <dt className='font-sans text-[10px] font-semibold tracking-[0.18em] text-olive uppercase'>
                                        Full Name
                                    </dt>
                                    <dd className='mt-1 font-sans text-sm text-forest'>{profile?.name}</dd>
                                </div>
                            </div>

                            <div className={detailRowClass}>
                                <FiMail
                                    size={16}
                                    strokeWidth={1.6}
                                    aria-hidden='true'
                                    className='mt-0.5 shrink-0 text-honey'
                                />
                                <div>
                                    <dt className='font-sans text-[10px] font-semibold tracking-[0.18em] text-olive uppercase'>
                                        Email Address
                                    </dt>
                                    <dd className='mt-1 font-sans text-sm text-forest'>{profile?.email}</dd>
                                </div>
                            </div>

                            <div className={detailRowClass}>
                                <FiShield
                                    size={16}
                                    strokeWidth={1.6}
                                    aria-hidden='true'
                                    className='mt-0.5 shrink-0 text-honey'
                                />
                                <div>
                                    <dt className='font-sans text-[10px] font-semibold tracking-[0.18em] text-olive uppercase'>
                                        Account Status
                                    </dt>
                                    <dd className='mt-1 font-sans text-sm text-forest'>Active</dd>
                                </div>
                            </div>
                        </dl>
                    </div>

                    <aside className='space-y-5'>
                        <div className='rounded-3xl border border-sand/70 bg-[#fbf8f1] p-6 shadow-[0_24px_60px_-54px_rgba(34,70,47,0.45)]'>
                            <h2 className='font-serif text-2xl text-forest'>Account Actions</h2>
                            <p className='mt-2 font-sans text-sm leading-6 text-olive'>
                                Keep track of your orders or continue exploring our natural collection.
                            </p>

                            <div className='mt-6 space-y-3'>
                                <Link
                                    to='/orders'
                                    className='flex items-center justify-between gap-3 rounded-2xl border border-sand bg-ivory px-4 py-3 font-sans text-sm text-forest transition-colors duration-300 hover:border-honey hover:bg-honey/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-honey/50'
                                >
                                    <span className='flex items-center gap-3'>
                                        <FiPackage
                                            size={16}
                                            strokeWidth={1.6}
                                            aria-hidden='true'
                                            className='text-honey'
                                        />
                                        My Orders
                                    </span>
                                    <FiArrowRight
                                        size={14}
                                        strokeWidth={1.8}
                                        aria-hidden='true'
                                        className='text-olive'
                                    />
                                </Link>

                                <Link
                                    to='/collection'
                                    className='flex items-center justify-between gap-3 rounded-2xl border border-sand bg-ivory px-4 py-3 font-sans text-sm text-forest transition-colors duration-300 hover:border-honey hover:bg-honey/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-honey/50'
                                >
                                    <span className='flex items-center gap-3'>
                                        <FiShoppingBag
                                            size={16}
                                            strokeWidth={1.6}
                                            aria-hidden='true'
                                            className='text-honey'
                                        />
                                        Continue Shopping
                                    </span>
                                    <FiArrowRight
                                        size={14}
                                        strokeWidth={1.8}
                                        aria-hidden='true'
                                        className='text-olive'
                                    />
                                </Link>
                            </div>
                        </div>

                        <p className='flex items-center justify-center gap-2 text-center font-sans text-xs leading-5 text-olive'>
                            <FiShield size={13} strokeWidth={1.8} aria-hidden='true' className='shrink-0 text-honey' />
                            Your account details are private and secure.
                        </p>
                    </aside>
                </div>
            )}
        </section>
    )
}

export default Profile
