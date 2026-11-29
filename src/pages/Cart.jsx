import { useContext, useMemo } from 'react'
import { FiArrowRight, FiMinus, FiPlus, FiShoppingBag, FiTrash2 } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import { ShopContext } from '../context/ShopContext'
import Title from '../components/Title'

const Cart = () => {
    const { products, currency, cartItems, updateQuantity, delivery_fee, getCartAmount } = useContext(ShopContext)

    const cartData = useMemo(() => {
        const tempData = []

        for (const items in cartItems) {
            for (const item in cartItems[items]) {
                if (cartItems[items][item] > 0) {
                    tempData.push({
                        _id: items,
                        size: item,
                        quantity: cartItems[items][item],
                    })
                }
            }
        }

        return tempData
    }, [cartItems])

    const cartLines = useMemo(
        () =>
            cartData
                .map((item) => {
                    const productData = products.find((product) => product.id === item._id)
                    if (!productData) return null
                    return { ...item, productData }
                })
                .filter(Boolean),
        [cartData, products]
    )

    const subtotal = getCartAmount()
    const shippingFee = subtotal > 0 ? delivery_fee : 0
    const total = subtotal + shippingFee

    return (
        <section className='pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24'>
            <Title
                eyebrow='Shopping Cart'
                text1='Your'
                text2='Cart'
                subtitle='Review your selected natural products, adjust quantities, and prepare for a wholesome checkout.'
            />

            {cartLines.length > 0 ? (
                <div className='mt-10 grid gap-10 lg:mt-12 lg:grid-cols-[minmax(0,1fr)_360px] lg:items-start lg:gap-12'>
                    <div className='min-w-0'>
                        <div className='hidden grid-cols-[minmax(0,1fr)_180px_120px] gap-6 border-b border-sand/60 pb-4 font-sans text-[11px] font-semibold tracking-[0.18em] text-clay uppercase md:grid'>
                            <p>Product</p>
                            <p className='text-center'>Quantity</p>
                            <p className='text-right'>Total</p>
                        </div>

                        <div className='divide-y divide-sand/60'>
                            {cartLines.map((item) => {
                                const lineTotal = item.productData.price * item.quantity

                                return (
                                    <div
                                        key={`${item._id}-${item.size}`}
                                        className='grid gap-4 py-6 sm:grid-cols-[112px_minmax(0,1fr)] sm:gap-5 md:grid-cols-[112px_minmax(0,1fr)_180px_120px] md:items-center md:gap-6'
                                    >
                                        <Link
                                            to={`/product/${item._id}`}
                                            className='block overflow-hidden rounded-2xl border border-sand/70 bg-linear-to-b from-[#f7f2e6] to-[#efe6d4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-honey focus-visible:ring-offset-2 focus-visible:ring-offset-ivory'
                                        >
                                            <img
                                                src={item.productData.image}
                                                alt={item.productData.name}
                                                className='aspect-square w-full object-contain p-3 transition-transform duration-500 hover:scale-[1.04]'
                                            />
                                        </Link>

                                        <div className='min-w-0'>
                                            <Link
                                                to={`/product/${item._id}`}
                                                className='inline-block font-serif text-lg leading-snug text-forest transition-colors duration-300 hover:text-clay focus-visible:outline-none focus-visible:text-clay'
                                            >
                                                {item.productData.name}
                                            </Link>
                                            <div className='mt-2 flex flex-wrap items-center gap-x-3 gap-y-2'>
                                                <span className='inline-flex rounded-full border border-sand bg-[#fbf8f1] px-3 py-1 font-sans text-[11px] font-medium tracking-[0.08em] text-olive uppercase'>
                                                    Size: {item.size}
                                                </span>
                                                <p className='font-sans text-sm text-olive'>
                                                    {currency}{item.productData.price}
                                                </p>
                                            </div>

                                            <button
                                                type='button'
                                                onClick={() => updateQuantity(item._id, item.size, 0)}
                                                className='mt-4 inline-flex items-center gap-2 font-sans text-[11px] font-semibold tracking-[0.12em] text-clay uppercase transition-colors duration-200 hover:text-forest focus-visible:outline-none focus-visible:text-forest md:hidden'
                                                aria-label={`Remove ${item.productData.name} ${item.size} from cart`}
                                            >
                                                <FiTrash2 size={14} strokeWidth={1.7} aria-hidden='true' />
                                                Remove
                                            </button>
                                        </div>

                                        <div className='flex items-center justify-between gap-4 md:justify-center'>
                                            <div className='inline-flex items-center rounded-full border border-sand bg-ivory'>
                                                <button
                                                    type='button'
                                                    onClick={() => updateQuantity(item._id, item.size, Math.max(1, item.quantity - 1))}
                                                    className='inline-flex h-10 w-10 items-center justify-center text-olive transition-colors duration-200 hover:text-forest focus-visible:outline-none focus-visible:text-forest disabled:cursor-not-allowed disabled:text-sand'
                                                    aria-label={`Decrease quantity of ${item.productData.name}`}
                                                    disabled={item.quantity <= 1}
                                                >
                                                    <FiMinus size={14} strokeWidth={1.8} aria-hidden='true' />
                                                </button>
                                                <span className='min-w-10 text-center font-sans text-sm font-medium text-forest'>
                                                    {item.quantity}
                                                </span>
                                                <button
                                                    type='button'
                                                    onClick={() => updateQuantity(item._id, item.size, item.quantity + 1)}
                                                    className='inline-flex h-10 w-10 items-center justify-center text-olive transition-colors duration-200 hover:text-forest focus-visible:outline-none focus-visible:text-forest'
                                                    aria-label={`Increase quantity of ${item.productData.name}`}
                                                >
                                                    <FiPlus size={14} strokeWidth={1.8} aria-hidden='true' />
                                                </button>
                                            </div>

                                            <p className='font-sans text-base font-medium text-forest md:hidden'>
                                                {currency}{lineTotal}
                                            </p>
                                        </div>

                                        <div className='hidden items-center justify-end gap-5 md:flex'>
                                            <p className='font-sans text-base font-medium text-forest'>
                                                {currency}{lineTotal}
                                            </p>
                                            <button
                                                type='button'
                                                onClick={() => updateQuantity(item._id, item.size, 0)}
                                                className='inline-flex h-9 w-9 items-center justify-center rounded-full border border-sand text-olive transition-colors duration-200 hover:border-honey hover:bg-honey/10 hover:text-forest focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-honey/50'
                                                aria-label={`Remove ${item.productData.name} ${item.size} from cart`}
                                            >
                                                <FiTrash2 size={15} strokeWidth={1.7} aria-hidden='true' />
                                            </button>
                                        </div>
                                    </div>
                                )
                            })}
                        </div>
                    </div>

                    <aside className='rounded-3xl border border-sand/70 bg-[#fbf8f1] p-6 sm:p-7 lg:sticky lg:top-28'>
                        <p className='font-sans text-[11px] font-semibold tracking-[0.22em] text-clay uppercase'>
                            Cart Totals
                        </p>
                        <h2 className='mt-3 font-serif text-2xl text-forest'>Order Summary</h2>

                        <div className='mt-6 space-y-4 border-t border-sand/60 pt-6'>
                            <div className='flex items-center justify-between gap-4 font-sans text-sm text-olive'>
                                <span>Subtotal</span>
                                <span className='font-medium text-forest'>{currency}{subtotal}</span>
                            </div>
                            <div className='flex items-center justify-between gap-4 font-sans text-sm text-olive'>
                                <span>Delivery Fee</span>
                                <span className='font-medium text-forest'>{currency}{shippingFee}</span>
                            </div>
                            <div className='flex items-center justify-between gap-4 border-t border-sand/60 pt-4 font-sans text-base text-forest'>
                                <span className='font-medium'>Total</span>
                                <span className='font-semibold'>{currency}{total}</span>
                            </div>
                        </div>

                        <Link
                            to='/place-order'
                            className='mt-7 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-forest px-6 font-sans text-[11px] font-semibold tracking-[0.16em] text-ivory uppercase transition-colors duration-300 hover:bg-[#1b3826] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-honey focus-visible:ring-offset-2 focus-visible:ring-offset-[#fbf8f1]'
                        >
                            Proceed to Checkout
                            <FiArrowRight size={15} strokeWidth={1.8} aria-hidden='true' className='text-honey' />
                        </Link>

                        <p className='mt-4 text-center font-sans text-xs leading-5 text-olive'>
                            Taxes and delivery are calculated based on your current cart.
                        </p>
                    </aside>
                </div>
            ) : (
                <div className='mt-10 rounded-3xl border border-sand/70 bg-[#fbf8f1] px-6 py-14 text-center sm:py-16'>
                    <div className='mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-honey/10 text-clay'>
                        <FiShoppingBag size={28} strokeWidth={1.4} aria-hidden='true' />
                    </div>
                    <h2 className='mt-6 font-serif text-3xl text-forest'>Your cart is looking a little empty</h2>
                    <p className='mx-auto mt-3 max-w-md font-sans text-sm leading-6 text-olive'>
                        Discover natural honey, pickles, herbal products, and traditional treats made with care.
                    </p>
                    <Link
                        to='/collection'
                        className='mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-forest px-7 py-3 font-sans text-[11px] font-semibold tracking-[0.14em] text-ivory uppercase transition-colors duration-300 hover:bg-[#1b3826] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-honey focus-visible:ring-offset-2 focus-visible:ring-offset-[#fbf8f1]'
                    >
                        Explore Products
                        <FiArrowRight size={15} strokeWidth={1.8} aria-hidden='true' className='text-honey' />
                    </Link>
                </div>
            )}
        </section>
    )
}

export default Cart