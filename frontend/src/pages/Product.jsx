import { useContext, useMemo, useState } from 'react'
import { FiCheck, FiPackage, FiRefreshCcw, FiShield } from 'react-icons/fi'
import { Link, useParams } from 'react-router-dom'
import { ShopContext } from '../context/ShopContext'
import RelatedProducts from '../components/RelatedProducts'

const ProductGallery = ({ product }) => {
    const images = useMemo(() => {
        const list = Array.isArray(product.images) ? product.images.filter(Boolean) : []
        if (list.length > 0) return list
        return product.image ? [product.image] : []
    }, [product])

    const [activeImage, setActiveImage] = useState(0)
    const currentImage = images[activeImage] || images[0] || ''

    return (
        <div className='lg:sticky lg:top-28 lg:self-start'>
            <div className='overflow-hidden rounded-3xl border border-sand/70 bg-linear-to-b from-[#f7f2e6] to-[#efe6d4]'>
                {currentImage ? (
                    <img
                        src={currentImage}
                        alt={images.length > 1 ? `${product.name} - image ${activeImage + 1}` : product.name}
                        className='aspect-square w-full object-contain p-6 sm:p-8 lg:p-10'
                    />
                ) : (
                    <div className='flex aspect-square items-center justify-center'>
                        <span className='font-sans text-[11px] font-semibold tracking-[0.2em] text-brown/50 uppercase'>
                            No image available
                        </span>
                    </div>
                )}
            </div>

            {images.length > 1 && (
                <div
                    className='mt-4 flex flex-wrap gap-3 sm:mt-5'
                    role='group'
                    aria-label='Product images'
                >
                    {images.map((image, index) => {
                        const active = index === activeImage
                        return (
                            <button
                                key={`${image}-${index}`}
                                type='button'
                                onClick={() => setActiveImage(index)}
                                aria-label={`View image ${index + 1} of ${images.length}`}
                                aria-pressed={active}
                                className={`h-20 w-20 overflow-hidden rounded-2xl border bg-linear-to-b from-[#f7f2e6] to-[#efe6d4] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-honey focus-visible:ring-offset-2 focus-visible:ring-offset-ivory sm:h-24 sm:w-24 ${
                                    active
                                        ? 'border-forest ring-2 ring-honey/40'
                                        : 'border-sand/70 hover:border-honey/70'
                                }`}
                            >
                                <img
                                    src={image}
                                    alt=''
                                    loading='lazy'
                                    decoding='async'
                                    className={`h-full w-full object-contain p-2 transition-opacity duration-200 ${
                                        active ? 'opacity-100' : 'opacity-70 hover:opacity-100'
                                    }`}
                                />
                            </button>
                        )
                    })}
                </div>
            )}
        </div>
    )
}

const ProductView = ({ productData, currency, addToCart }) => {
    const [selectedSize, setSelectedSize] = useState('')
    const [added, setAdded] = useState(false)
    const [sizeError, setSizeError] = useState('')

    const handleAddToCart = () => {
        if (productData.sizes?.length && !selectedSize) {
            setSizeError('Please select a size before adding to cart.')
            return
        }

        addToCart(productData.id, selectedSize)
        setSizeError('')
        setAdded(true)
        window.setTimeout(() => setAdded(false), 1800)
    }

    return (
        <section className='pt-8 pb-16 sm:pt-12 sm:pb-20 lg:pt-14 lg:pb-24'>
            <div className='grid gap-10 lg:grid-cols-2 lg:gap-12 xl:gap-16'>
                <ProductGallery product={productData} />

                <div className='min-w-0'>
                    <p className='font-sans text-[11px] font-semibold tracking-[0.22em] text-clay uppercase'>
                        {productData.category}
                    </p>

                    <h1 className='mt-4 font-serif text-3xl leading-tight text-forest sm:text-4xl lg:text-[2.75rem]'>
                        {productData.name}
                    </h1>

                    <p className='mt-5 font-sans text-2xl font-medium text-forest'>
                        {currency}{productData.price}
                    </p>

                    <p className='mt-6 max-w-xl font-sans text-sm leading-7 text-olive sm:text-base'>
                        {productData.description}
                    </p>

                    {productData.sizes?.length > 0 && (
                        <div className='mt-8 border-t border-sand/60 pt-7'>
                            <div className='flex items-center justify-between gap-4'>
                                <p className='font-sans text-[11px] font-semibold tracking-[0.2em] text-forest uppercase'>
                                    Select Size
                                </p>
                                {selectedSize && (
                                    <p className='font-sans text-sm text-olive'>
                                        Selected: <span className='font-medium text-forest'>{selectedSize}</span>
                                    </p>
                                )}
                            </div>

                            <div className='mt-4 flex flex-wrap gap-3'>
                                {productData.sizes.map((size) => {
                                    const active = selectedSize === size
                                    return (
                                        <button
                                            key={size}
                                            type='button'
                                            onClick={() => {
                                                setSelectedSize(size)
                                                setSizeError('')
                                            }}
                                            className={`min-w-16 rounded-full border px-4 py-2.5 font-sans text-sm transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-honey/50 focus-visible:ring-offset-2 focus-visible:ring-offset-ivory ${
                                                active
                                                    ? 'border-forest bg-forest text-ivory'
                                                    : 'border-sand bg-ivory text-olive hover:border-honey hover:text-forest'
                                            }`}
                                            aria-pressed={active}
                                        >
                                            {size}
                                        </button>
                                    )
                                })}
                            </div>

                            {sizeError && (
                                <p className='mt-3 font-sans text-sm text-clay' role='status'>
                                    {sizeError}
                                </p>
                            )}
                        </div>
                    )}

                    <div className='mt-8 flex flex-col gap-4 sm:flex-row sm:items-center'>
                        <button
                            type='button'
                            onClick={handleAddToCart}
                            className='inline-flex h-12 items-center justify-center rounded-full bg-forest px-8 font-sans text-[11px] font-semibold tracking-[0.16em] text-ivory uppercase transition-all duration-300 hover:bg-[#1b3826] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-honey focus-visible:ring-offset-2 focus-visible:ring-offset-ivory sm:min-w-52'
                        >
                            {added ? 'Added to Cart' : 'Add to Cart'}
                        </button>

                        {added && (
                            <p className='flex items-center gap-2 font-sans text-sm text-olive' role='status' aria-live='polite'>
                                <FiCheck size={16} strokeWidth={1.8} className='text-honey' aria-hidden='true' />
                                Item added to your cart.
                            </p>
                        )}
                    </div>

                    <div className='mt-10 grid gap-4 border-t border-sand/60 pt-8 sm:grid-cols-3 sm:gap-5'>
                        <div className='flex gap-3'>
                            <div className='mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-honey/10 text-clay'>
                                <FiRefreshCcw size={16} strokeWidth={1.6} aria-hidden='true' />
                            </div>
                            <div>
                                <p className='font-sans text-sm font-medium text-forest'>Easy Returns</p>
                                <p className='mt-1 font-sans text-xs leading-5 text-olive'>7-day return policy for a worry-free purchase.</p>
                            </div>
                        </div>

                        <div className='flex gap-3'>
                            <div className='mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-honey/10 text-clay'>
                                <FiPackage size={16} strokeWidth={1.6} aria-hidden='true' />
                            </div>
                            <div>
                                <p className='font-sans text-sm font-medium text-forest'>Careful Delivery</p>
                                <p className='mt-1 font-sans text-xs leading-5 text-olive'>Securely packed and delivered with care.</p>
                            </div>
                        </div>

                        <div className='flex gap-3'>
                            <div className='mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-honey/10 text-clay'>
                                <FiShield size={16} strokeWidth={1.6} aria-hidden='true' />
                            </div>
                            <div>
                                <p className='font-sans text-sm font-medium text-forest'>Natural Quality</p>
                                <p className='mt-1 font-sans text-xs leading-5 text-olive'>Made with natural ingredients and traditional care.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

const fetchProductData = (products, id) => products.find((product) => product.id === id) || false

const Product = () => {
    const { productId } = useParams()
    const { products, currency, addToCart } = useContext(ShopContext)

    const productData = useMemo(() => {
        if (!products.length) return null
        return fetchProductData(products, productId)
    }, [products, productId])

    if (productData === null) {
        return (
            <div className='py-20 text-center sm:py-28'>
                <p className='font-sans text-sm tracking-[0.14em] text-olive uppercase'>Loading product...</p>
            </div>
        )
    }

    if (productData === false) {
        return (
            <div className='py-20 text-center sm:py-28'>
                <p className='font-sans text-[11px] font-semibold tracking-[0.24em] text-clay uppercase'>Product Not Found</p>
                <h1 className='mt-4 font-serif text-3xl text-forest sm:text-4xl'>This product could not be found</h1>
                <p className='mt-4 font-sans text-sm leading-6 text-olive'>
                    The product you&apos;re looking for may have been moved or is no longer available.
                </p>
                <Link
                    to='/collection'
                    className='mt-8 inline-flex items-center justify-center rounded-full bg-forest px-7 py-3 font-sans text-[11px] font-semibold tracking-[0.14em] text-ivory uppercase transition-colors duration-300 hover:bg-[#1b3826] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-honey focus-visible:ring-offset-2 focus-visible:ring-offset-ivory'
                >
                    Browse Collection
                </Link>
            </div>
        )
    }

    return (
        <>
            <ProductView key={productId} productData={productData} currency={currency} addToCart={addToCart} />
            <RelatedProducts
                category={productData.category}
                subcategory={productData.subCategory}
                currentId={productData.id}
            />
        </>
    )
}

export default Product