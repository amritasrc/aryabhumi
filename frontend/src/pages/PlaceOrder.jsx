import { useContext, useState } from 'react'
import { FiArrowLeft, FiArrowRight, FiCreditCard, FiLock, FiShield, FiTruck } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import Title from '../components/Title'
import { ShopContext } from '../context/ShopContext'
import { useNavigate } from 'react-router-dom'

const inputClass =
    'h-12 w-full rounded-xl border border-sand bg-ivory px-4 font-sans text-sm text-forest transition-all duration-200 placeholder:text-olive/50 hover:border-honey/70 focus:border-honey focus:outline-none focus:ring-2 focus:ring-honey/25'

const CheckoutField = ({
    id,
    label,
    type = 'text',
    placeholder,
    autoComplete,
    inputMode,
    maxLength,
    value,
    onChange,
    className = '',
}) => (
    <div className={className}>
        <label
            htmlFor={id}
            className='mb-2 flex items-center gap-1.5 font-sans text-[11px] font-semibold tracking-[0.16em] text-forest uppercase'
        >
            {label}
            <span aria-hidden='true' className='text-clay'>
                *
            </span>
            <span className='sr-only'>(required)</span>
        </label>
        <input
            id={id}
            name={id}
            type={type}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            autoComplete={autoComplete}
            inputMode={inputMode}
            maxLength={maxLength}
            required
            aria-required='true'
            className={inputClass}
        />
    </div>
)

const PaymentOption = ({ id, value, title, description, icon: Icon, selected, disabled = false, onSelect }) => (
    <label
        htmlFor={id}
        className={`group relative flex items-start gap-4 rounded-2xl border p-4 transition-all duration-300 focus-within:ring-2 focus-within:ring-honey/50 focus-within:ring-offset-2 focus-within:ring-offset-[#fbf8f1] sm:p-5 ${disabled ? 'cursor-not-allowed opacity-60' : 'cursor-pointer'
            } ${selected
                ? 'border-honey bg-honey/8 shadow-[0_18px_40px_-32px_rgba(138,90,43,0.65)]'
                : 'border-sand bg-ivory hover:border-honey/60 hover:bg-honey/3'
            }`}
    >
        <input
            id={id}
            type='radio'
            name='paymentMethod'
            value={value}
            defaultChecked={selected}
            disabled={disabled}
            onChange={onSelect}
            className='sr-only'
        />

        <span
            aria-hidden='true'
            className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors duration-300 ${selected
                ? 'border-honey bg-honey'
                : 'border-sand bg-ivory group-hover:border-honey/70'
                }`}
        >
            <span
                className={`h-2 w-2 rounded-full bg-forest transition-opacity duration-300 ${selected ? 'opacity-100' : 'opacity-0'
                    }`}
            />
        </span>

        <span className='min-w-0 flex-1'>
            <span className='block font-sans text-sm font-medium text-forest'>{title}</span>
            <span className='mt-1 block font-sans text-xs leading-5 text-olive'>{description}</span>
        </span>

        <span
            aria-hidden='true'
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-colors duration-300 ${selected ? 'bg-honey/20 text-clay' : 'bg-[#f3ebdb] text-olive'
                }`}
        >
            <Icon size={17} strokeWidth={1.6} />
        </span>
    </label>
)

const PlaceOrder = () => {
    const { currency, delivery_fee, getCartAmount, getCartCount } = useContext(ShopContext)
    const navigate = useNavigate()

    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        street: '',
        city: '',
        state: '',
        pin: '',
    })
    const [placingOrder, setPlacingOrder] = useState(false)
    const [orderError, setOrderError] = useState('')

    const subtotal = getCartAmount()
    const shippingFee = subtotal > 0 ? delivery_fee : 0
    const total = subtotal + shippingFee
    const cartCount = getCartCount()

    const handleChange = (event) => {
        const { name, value } = event.target
        setFormData((previous) => ({ ...previous, [name]: value }))
    }

    const handleSubmit = async (event) => {
        event.preventDefault()
        if (placingOrder) return

        setPlacingOrder(true)
        setOrderError('')
        try {
            const res = await fetch('/api/order/place', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    userId: localStorage.getItem('userId') || '',
                    items: [], // will be populated from cart context in real app
                    amount: total,
                    address: formData,
                    paymentMethod: 'COD',
                    payment: false,
                }),
            })
            const data = await res.json()
            if (res.ok) {
                setPlacingOrder(false)
                navigate('/orders')
            } else {
                setOrderError(data.message || 'Order failed')
                setPlacingOrder(false)
            }
        } catch (error) {
            setOrderError('Network error. Please try again.')
            setPlacingOrder(false)
        }
    }

    return (
        <section className='pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24'>
            <div className='flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between'>
                <Title
                    eyebrow='Secure Checkout'
                    text1='Complete Your'
                    text2='Order'
                    subtitle='Share your delivery details and choose how you would like to pay. We will take care of the rest.'
                />

                <Link
                    to='/cart'
                    className='group inline-flex items-center gap-2 self-start font-sans text-[11px] font-semibold tracking-[0.14em] text-olive uppercase transition-colors duration-300 hover:text-forest focus-visible:outline-none focus-visible:text-forest sm:self-auto sm:pb-1'
                >
                    <FiArrowLeft
                        size={15}
                        strokeWidth={1.8}
                        aria-hidden='true'
                        className='transition-transform duration-300 group-hover:-translate-x-0.5'
                    />
                    Back to Cart
                </Link>
            </div>

            <div className='mt-10 grid gap-8 lg:mt-12 lg:grid-cols-[minmax(0,1fr)_380px] lg:items-start lg:gap-10 xl:gap-12'>
                <form
                    id='checkout-form'
                    aria-labelledby='delivery-information'
                    onSubmit={handleSubmit}
                    className='rounded-3xl border border-sand/70 bg-[#fbf8f1] p-5 shadow-[0_30px_70px_-60px_rgba(34,70,47,0.55)] sm:p-8'
                >
                    <div className='border-b border-sand/60 pb-6'>
                        <p className='font-sans text-[10px] font-semibold tracking-[0.24em] text-clay uppercase'>
                            Step 01 · Delivery
                        </p>
                        <div className='mt-2 flex flex-wrap items-end justify-between gap-3'>
                            <h2
                                id='delivery-information'
                                className='font-serif text-2xl leading-tight text-forest sm:text-3xl'
                            >
                                Delivery Information
                            </h2>
                            <p className='font-sans text-[11px] tracking-[0.08em] text-olive'>
                                <span aria-hidden='true' className='text-clay'>
                                    *
                                </span>{' '}
                                Required fields
                            </p>
                        </div>
                        <p className='mt-2 max-w-xl font-sans text-sm leading-6 text-olive'>
                            Tell us where to send your order so it reaches you fresh and on time.
                        </p>
                    </div>

                    <div className='mt-7 grid gap-5 sm:grid-cols-2'>
                        <CheckoutField
                            id='firstName'
                            label='First Name'
                            placeholder='Aarav'
                            autoComplete='given-name'
                            value={formData.firstName}
                            onChange={handleChange}
                        />
                        <CheckoutField
                            id='lastName'
                            label='Last Name'
                            placeholder='Sharma'
                            autoComplete='family-name'
                            value={formData.lastName}
                            onChange={handleChange}
                        />
                        <CheckoutField
                            id='email'
                            label='Email Address'
                            type='email'
                            placeholder='you@example.com'
                            autoComplete='email'
                            value={formData.email}
                            onChange={handleChange}
                        />
                        <CheckoutField
                            id='phone'
                            label='Phone Number'
                            type='tel'
                            placeholder='98765 43210'
                            autoComplete='tel'
                            inputMode='tel'
                            maxLength={15}
                            value={formData.phone}
                            onChange={handleChange}
                        />
                        <CheckoutField
                            id='street'
                            label='Street Address'
                            placeholder='House no., street, area'
                            autoComplete='street-address'
                            value={formData.street}
                            onChange={handleChange}
                            className='sm:col-span-2'
                        />
                    </div>

                    <div className='mt-5 grid gap-5 sm:grid-cols-3'>
                        <CheckoutField
                            id='city'
                            label='City'
                            placeholder='Pune'
                            autoComplete='address-level2'
                            value={formData.city}
                            onChange={handleChange}
                        />
                        <CheckoutField
                            id='state'
                            label='State'
                            placeholder='Maharashtra'
                            autoComplete='address-level1'
                            value={formData.state}
                            onChange={handleChange}
                        />
                        <CheckoutField
                            id='pin'
                            label='PIN Code'
                            placeholder='411001'
                            autoComplete='postal-code'
                            inputMode='numeric'
                            maxLength={6}
                            value={formData.pin}
                            onChange={handleChange}
                        />
                    </div>

                    <div className='mt-8 flex items-start gap-3 rounded-2xl border border-sand/60 bg-ivory/70 px-4 py-3.5'>
                        <FiShield
                            size={16}
                            strokeWidth={1.7}
                            aria-hidden='true'
                            className='mt-0.5 shrink-0 text-honey'
                        />
                        <p className='font-sans text-xs leading-5 text-olive'>
                            Your personal details are safe with us and will only be used to deliver your order.
                        </p>
                    </div>
                </form>

                <aside className='space-y-5'>
                    <div className='rounded-3xl border border-sand/70 bg-[#fbf8f1] p-5 shadow-[0_30px_70px_-60px_rgba(34,70,47,0.55)] sm:p-7'>
                        <div className='flex items-center justify-between gap-4'>
                            <h2 className='font-serif text-2xl text-forest'>Order Summary</h2>
                            {cartCount > 0 && (
                                <span className='rounded-full border border-sand bg-ivory px-3 py-1 font-sans text-[10px] font-semibold tracking-[0.14em] text-olive uppercase'>
                                    {cartCount} {cartCount === 1 ? 'Item' : 'Items'}
                                </span>
                            )}
                        </div>

                        <div className='mt-6 space-y-4 border-t border-sand/60 pt-6'>
                            <div className='flex items-center justify-between gap-4 font-sans text-sm text-olive'>
                                <span>Subtotal</span>
                                <span className='font-medium text-forest'>
                                    {currency}
                                    {subtotal}
                                </span>
                            </div>
                            <div className='flex items-center justify-between gap-4 font-sans text-sm text-olive'>
                                <span>Delivery Fee</span>
                                <span className='font-medium text-forest'>
                                    {currency}
                                    {shippingFee}
                                </span>
                            </div>
                        </div>

                        <div className='mt-6 flex items-end justify-between gap-4 rounded-2xl border border-honey/30 bg-honey/10 px-4 py-4 sm:px-5'>
                            <div>
                                <p className='font-sans text-[10px] font-semibold tracking-[0.2em] text-clay uppercase'>
                                    Total Amount
                                </p>
                                <p className='mt-1 font-sans text-xs text-olive'>Delivery included</p>
                            </div>
                            <p className='font-serif text-3xl leading-none text-forest'>
                                {currency}
                                {total}
                            </p>
                        </div>
                    </div>

                    <div className='rounded-3xl border border-sand/70 bg-[#fbf8f1] p-5 shadow-[0_30px_70px_-60px_rgba(34,70,47,0.55)] sm:p-7'>
                        <div className='flex items-start justify-between gap-4'>
                            <div>
                                <p className='font-sans text-[10px] font-semibold tracking-[0.24em] text-clay uppercase'>
                                    Step 02 · Payment
                                </p>
                                <h2 className='mt-2 font-serif text-2xl text-forest'>Payment Method</h2>
                            </div>
                            <span
                                aria-hidden='true'
                                className='flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-honey/10 text-clay'
                            >
                                <FiLock size={15} strokeWidth={1.7} />
                            </span>
                        </div>

                        <div role='radiogroup' aria-label='Payment method' className='mt-5 space-y-3'>
                            <PaymentOption
                                id='payment-cod'
                                value='COD'
                                title='Cash on Delivery'
                                description='Pay in cash when your order arrives at your doorstep.'
                                icon={FiTruck}
                                selected
                            />
                            <PaymentOption
                                id='payment-online'
                                value='online'
                                title='Online Payment'
                                description='UPI, cards, and net banking — coming soon. Cash on Delivery is available for now.'
                                icon={FiCreditCard}
                                disabled
                            />
                        </div>
                    </div>

                    <button
                        type='submit'
                        form='checkout-form'
                        disabled={placingOrder}
                        className='group inline-flex h-14 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-forest px-6 font-sans text-[11px] font-semibold tracking-[0.18em] text-ivory uppercase transition-all duration-300 hover:bg-[#1b3826] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-honey focus-visible:ring-offset-2 focus-visible:ring-offset-ivory disabled:cursor-not-allowed disabled:opacity-60'
                    >
                        {placingOrder ? 'Placing Order...' : 'Place Order'}
                        <FiArrowRight
                            size={15}
                            strokeWidth={1.8}
                            aria-hidden='true'
                            className='text-honey transition-transform duration-300 group-hover:translate-x-0.5'
                        />
                    </button>

                    {orderError && (
                        <p className='mt-3 font-sans text-sm text-clay' role='status'>
                            {orderError}
                        </p>
                    )}

                    <p
                        id='checkout-note'
                        className='flex items-center justify-center gap-2 text-center font-sans text-xs leading-5 text-olive'
                    >
                        <FiLock size={13} strokeWidth={1.8} aria-hidden='true' className='shrink-0 text-honey' />
                        Secure checkout · Your details are protected.
                    </p>

                    <p className='pt-1 text-center font-serif text-sm italic text-clay'>
                        Eat Natural, Feel Healthy, Live Happy.
                    </p>
                </aside>
            </div>
        </section>
    )
}

export default PlaceOrder
