import { useContext, useMemo } from 'react'
import { FiArrowRight } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import { ShopContext } from '../context/ShopContext'
import Title from './Title'

const RelatedProducts = ({ category, subcategory, currentId }) => {
    const { products, currency } = useContext(ShopContext)

    const relatedProducts = useMemo(() => {
        const others = products.filter((product) => product.id !== currentId)
        const sameSubcategory = others.filter(
            (product) => product.category === category && product.subCategory === subcategory
        )
        const sameCategory = others.filter(
            (product) => product.category === category && product.subCategory !== subcategory
        )
        const remaining = others.filter((product) => product.category !== category)

        return [...sameSubcategory, ...sameCategory, ...remaining].slice(0, 4)
    }, [products, category, subcategory, currentId])

    if (relatedProducts.length === 0) return null

    return (
        <section
            aria-labelledby='related-products-heading'
            className='border-t border-sand/60 pt-14 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24'
        >
            <Title
                id='related-products-heading'
                align='center'
                eyebrow='You May Also Like'
                text1='Related'
                text2='Products'
                subtitle='Discover more natural favourites from our collection, thoughtfully crafted for your everyday wellness.'
            />

            <div className='mt-10 grid grid-cols-2 gap-x-4 gap-y-8 sm:mt-12 sm:grid-cols-3 sm:gap-x-6 sm:gap-y-10 lg:grid-cols-4'>
                {relatedProducts.map((product) => (
                    <Link
                        key={product.id}
                        to={`/product/${product.id}`}
                        className='group rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-honey focus-visible:ring-offset-4 focus-visible:ring-offset-ivory'
                    >
                        <div className='relative overflow-hidden rounded-2xl border border-sand/70 bg-linear-to-b from-[#f7f2e6] to-[#efe6d4] transition-colors duration-500 group-hover:border-honey/60'>
                            <img
                                src={product.image}
                                alt={product.name}
                                loading='lazy'
                                decoding='async'
                                className='aspect-square w-full object-contain p-4 transition-transform duration-700 ease-out group-hover:scale-[1.06] sm:p-5'
                            />
                            <span className='absolute left-3 top-3 rounded-full border border-sand/80 bg-ivory/90 px-2.5 py-1 font-sans text-[9px] font-semibold tracking-[0.14em] text-olive uppercase backdrop-blur-sm'>
                                {product.category}
                            </span>
                        </div>

                        <div className='mt-4 flex items-start justify-between gap-2'>
                            <div>
                                <h3 className='font-serif text-base leading-snug text-forest transition-colors duration-300 group-hover:text-clay sm:text-lg'>
                                    {product.name}
                                </h3>
                                <p className='mt-1.5 font-sans text-sm font-medium text-clay'>
                                    {currency}{product.price}
                                </p>
                            </div>
                            <span
                                aria-hidden='true'
                                className='mt-1 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-sand text-olive transition-all duration-300 group-hover:border-honey group-hover:bg-honey group-hover:text-forest'
                            >
                                <FiArrowRight size={13} strokeWidth={1.8} />
                            </span>
                        </div>
                    </Link>
                ))}
            </div>
        </section>
    )
}

export default RelatedProducts