import { useContext, useMemo, useEffect, useState } from 'react'
import { FiArrowRight, FiEye, FiShoppingBag, FiTruck } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import Title from '../components/Title'
import { ShopContext } from '../context/ShopContext'

const statusTones = {
    'Order Placed': {
        badge: 'border-honey/30 bg-honey/10 text-clay',
        dot: 'bg-honey',
    },
    Processing: {
        badge: 'border-[#ddcba2] bg-[#f3ecd9] text-[#74552a]',
        dot: 'bg-[#b0843d]',
    },
    Shipped: {
        badge: 'border-[#c4d0bb] bg-[#eef3ea] text-[#4d654c]',
        dot: 'bg-[#718c6c]',
    },
    Delivered: {
        badge: 'border-forest/20 bg-forest/10 text-forest',
        dot: 'bg-forest',
    },
    Cancelled: {
        badge: 'border-[#e3c4b8] bg-[#f7ebe6] text-[#9a513f]',
        dot: 'bg-[#b06a55]',
    },
}

const formatOrderDate = (value) => {
    const date = new Date(value)
    if (Number.isNaN(date.getTime())) return value

    return date.toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
    })
}

const StatusBadge = ({ status }) => {
    const tone = statusTones[status] || statusTones.Processing

    return (
        <span
            className={`inline-flex w-fit items-center gap-1.5 rounded-full border px-2.5 py-1 font-sans text-[10px] font-semibold tracking-[0.08em] uppercase ${tone.badge}`}
        >
            <span aria-hidden='true' className={`h-1.5 w-1.5 rounded-full ${tone.dot}`} />
            {status}
        </span>
    )
}

const Orders = () => {
    const { currency } = useContext(ShopContext)
    const { token } = useContext(ShopContext)
    const navigate = useNavigate()
    const [orders, setOrders] = useState([])

    useEffect(() => {
        if (token) {
            fetch('/api/order/userOrder', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ userId: token }),
            })
                .then((res) => res.json())
                .then((data) => {
                    if (data.success) {
                        setOrders(data.orders || []);
                    }
                })
                .catch((err) => console.error('Failed to fetch orders:', err));
        }
    }, [token])

    return (
        <section className='pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24'>
            <div className='flex flex-col gap-6 border-b border-sand/60 pb-8 sm:flex-row sm:items-end sm:justify-between'>
                <Title
                    eyebrow='Your Account'
                    text1='My'
                    text2='Orders'
                    subtitle='Track and manage your recent orders.'
                />

                <Link
                    to='/collection'
                    className='group inline-flex items-center gap-2 self-start rounded-full border border-sand px-5 py-3 font-sans text-[11px] font-semibold tracking-[0.14em] text-forest transition-colors duration-300 hover:border-honey hover:bg-honey/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-honey/50 sm:self-auto'
                >
                    Continue Shopping
                    <FiArrowRight
                        size={14}
                        strokeWidth={1.8}
                        aria-hidden='true'
                        className='text-clay transition-transform duration-300 group-hover:translate-x-0.5'
                    />
                </Link>
            </div>

            {orders.length > 0 ? (
                <div className='mt-8 space-y-5'>
                    {orders.map((order) => (
                        <article
                            key={order.id}
                            aria-label={`Order ${order.id}`}
                            className='overflow-hidden rounded-3xl border border-sand/70 bg-[#fbf8f1] shadow-[0_24px_60px_-54px_rgba(34,70,47,0.45)] transition-colors duration-300 hover:border-honey/40'
                        >
                            <div className='flex flex-col lg:flex-row'>
                                <div className='min-w-0 flex-1 p-5 sm:p-6'>
                                    <div className='flex gap-4 sm:gap-5'>
                                        <Link
                                            to={`/product/${order.product.id}`}
                                            className='h-24 w-24 shrink-0 overflow-hidden rounded-2xl border border-sand/70 bg-linear-to-b from-[#f7f2e6] to-[#efe6d4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-honey focus-visible:ring-offset-2 focus-visible:ring-offset-[#fbf8f1] sm:h-28 sm:w-28'
                                        >
                                            <img
                                                src={order.product.image}
                                                alt={order.product.name}
                                                loading='lazy'
                                                decoding='async'
                                                className='h-full w-full object-contain p-3 transition-transform duration-500 hover:scale-[1.05]'
                                            />
                                        </Link>

                                        <div className='min-w-0 flex-1'>
                                            <p className='font-sans text-[10px] font-semibold tracking-[0.18em] text-clay uppercase'>
                                                {order.product.category}
                                            </p>
                                            <Link
                                                to={`/product/${order.product.id}`}
                                                className='mt-2 inline-block font-serif text-lg leading-snug text-forest transition-colors duration-300 hover:text-clay focus-visible:outline-none focus-visible:text-clay sm:text-xl'
                                            >
                                                {order.product.name}
                                            </Link>

                                            <div className='mt-3 flex flex-wrap items-center gap-2'>
                                                <span className='inline-flex rounded-full border border-sand bg-ivory px-3 py-1 font-sans text-[10px] font-medium tracking-[0.08em] text-olive uppercase'>
                                                    Size: {order.size}
                                                </span>
                                                <span className='inline-flex rounded-full border border-sand bg-ivory px-3 py-1 font-sans text-[10px] font-medium tracking-[0.08em] text-olive uppercase'>
                                                    Qty: {order.quantity}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className='border-t border-sand/60 bg-[#f7f2e6]/70 p-5 sm:p-6 lg:w-80 lg:shrink-0 lg:border-t-0 lg:border-l lg:px-7 lg:py-6'>
                                    <dl className='grid grid-cols-2 gap-x-5 gap-y-4'>
                                        <div>
                                            <dt className='font-sans text-[9px] font-semibold tracking-[0.18em] text-olive uppercase'>
                                                Order ID
                                            </dt>
                                            <dd className='mt-1 font-sans text-sm font-medium text-forest'>#{order.id}</dd>
                                        </div>
                                        <div>
                                            <dt className='font-sans text-[9px] font-semibold tracking-[0.18em] text-olive uppercase'>
                                                Order Date
                                            </dt>
                                            <dd className='mt-1 font-sans text-sm text-forest'>{formatOrderDate(order.date)}</dd>
                                        </div>
                                        <div>
                                            <dt className='font-sans text-[9px] font-semibold tracking-[0.18em] text-olive uppercase'>
                                                Total Amount
                                            </dt>
                                            <dd className='mt-1 font-serif text-xl leading-none text-forest'>
                                                {currency}
                                                {order.total}
                                            </dd>
                                        </div>
                                        <div>
                                            <dt className='font-sans text-[9px] font-semibold tracking-[0.18em] text-olive uppercase'>
                                                Status
                                            </dt>
                                            <dd className='mt-1.5'>
                                                <StatusBadge status={order.status} />
                                            </dd>
                                        </div>
                                    </dl>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            ) : (
                <div className='mt-10'>
                    <EmptyOrdersReact />
                </div>
            )}
        </section>
    )
}

const EmptyOrdersReact = () => (
    <div className='rounded-3xl border border-sand/70 bg-[#fbf8f1] px-6 py-14 text-center shadow-[0_24px_60px_-54px_rgba(34,70,47,0.45)] sm:py-16'>
        <div className='mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-honey/10 text-clay'>
            <FiShoppingBag size={28} strokeWidth={1.4} aria-hidden='true' />
        </div>
        <h2 className='mt-6 font-serif text-3xl text-forest'>No Orders Yet</h2>
        <p className='mx-auto mt-3 max-w-md font-sans text-sm leading-6 text-olive'>
            Your order history is waiting to be filled with natural goodness. Explore our collection and
            find something wholesome for your home.
        </p>
        <Link
            to='/collection'
            className='mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-forest px-7 py-3 font-sans text-[11px] font-semibold tracking-[0.14em] text-ivory uppercase transition-colors duration-300 hover:bg-[#1b3826] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-honey focus-visible:ring-offset-2 focus-visible:ring-offset-[#fbf8f1]'
        >
            Continue Shopping
            <FiArrowRight size={15} strokeWidth={1.8} aria-hidden='true' className='text-honey' />
        </Link>
    </div>
)

export default Orders