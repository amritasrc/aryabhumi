import { useContext, useMemo, useState } from 'react'
import { FiArrowRight, FiChevronDown, FiFilter, FiX } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import { ShopContext } from '../context/ShopContext'
import { categories as categoryList } from '../assets/assets'
import Title from '../components/Title'

const sortOptions = [
    { value: 'relevant', label: 'Relevance' },
    { value: 'low-high', label: 'Price: Low to High' },
    { value: 'high-low', label: 'Price: High to Low' },
    { value: 'newest', label: 'Newest' },
]

const FilterCheckbox = ({ id, label, checked, onChange }) => (
    <label
        htmlFor={id}
        className='group flex cursor-pointer items-center gap-3 py-1.5 text-sm text-olive transition-colors duration-200 hover:text-forest'
    >
        <span className='relative flex h-4 w-4 shrink-0 items-center justify-center'>
            <input
                id={id}
                type='checkbox'
                checked={checked}
                onChange={onChange}
                className='peer h-4 w-4 cursor-pointer appearance-none rounded border border-sand bg-ivory transition-colors duration-200 checked:border-honey checked:bg-honey focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-honey/50 focus-visible:ring-offset-2 focus-visible:ring-offset-ivory'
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
        <span className={checked ? 'text-forest' : ''}>{label}</span>
    </label>
)

const Collection = () => {
    const { products, currency, search } = useContext(ShopContext)
    const [showFilter, setShowFilter] = useState(false)
    const [selectedCategories, setSelectedCategories] = useState([])
    const [selectedSubcategories, setSelectedSubcategories] = useState([])
    const [sortType, setSortType] = useState('relevant')

    const availableSubcategories = useMemo(() => {
        const source = selectedCategories.length > 0
            ? products.filter((product) => selectedCategories.includes(product.category))
            : products

        return [...new Set(source.map((product) => product.subCategory))]
    }, [products, selectedCategories])

    const activeSubcategories = useMemo(
        () => selectedSubcategories.filter((subcategory) => availableSubcategories.includes(subcategory)),
        [selectedSubcategories, availableSubcategories]
    )

    const filteredProducts = useMemo(() => {
        let result = [...products]

        if (search.trim()) {
            const query = search.trim().toLowerCase()
            result = result.filter(
                (product) =>
                    product.name.toLowerCase().includes(query) ||
                    product.category.toLowerCase().includes(query) ||
                    product.subCategory.toLowerCase().includes(query)
            )
        }

        if (selectedCategories.length > 0) {
            result = result.filter((product) => selectedCategories.includes(product.category))
        }

        if (activeSubcategories.length > 0) {
            result = result.filter((product) => activeSubcategories.includes(product.subCategory))
        }

        switch (sortType) {
            case 'low-high':
                result.sort((a, b) => a.price - b.price)
                break
            case 'high-low':
                result.sort((a, b) => b.price - a.price)
                break
            case 'newest':
                result.sort((a, b) => new Date(b.date) - new Date(a.date))
                break
            default:
                break
        }

        return result
    }, [products, search, selectedCategories, activeSubcategories, sortType])

    const hasActiveFilters = selectedCategories.length > 0 || activeSubcategories.length > 0

    const toggleCategory = (category) => {
        setSelectedCategories((prev) =>
            prev.includes(category) ? prev.filter((item) => item !== category) : [...prev, category]
        )
    }

    const toggleSubcategory = (subcategory) => {
        setSelectedSubcategories((prev) =>
            prev.includes(subcategory)
                ? prev.filter((item) => item !== subcategory)
                : [...prev, subcategory]
        )
    }

    const clearFilters = () => {
        setSelectedCategories([])
        setSelectedSubcategories([])
        setSortType('relevant')
    }

    return (
        <section className='pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24'>
            <div className='flex flex-col gap-6 border-b border-sand/60 pb-8 sm:flex-row sm:items-end sm:justify-between'>
                <Title
                    eyebrow='Our Collection'
                    text1='Explore'
                    text2='Natural Goodness'
                    subtitle='Discover honey, pickles, herbal blends, and wholesome traditional foods made with care and rooted in nature.'
                />

                <div className='flex items-center gap-3 sm:pb-1'>
                    <button
                        type='button'
                        onClick={() => setShowFilter((open) => !open)}
                        className='inline-flex items-center gap-2 rounded-full border border-sand px-4 py-2.5 font-sans text-[11px] font-semibold tracking-[0.14em] text-forest uppercase transition-colors duration-300 hover:border-honey hover:text-clay focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-honey/50 lg:hidden'
                        aria-expanded={showFilter}
                        aria-controls='collection-filters'
                    >
                        <FiFilter size={14} strokeWidth={1.8} aria-hidden='true' />
                        Filters
                        {(selectedCategories.length > 0 || activeSubcategories.length > 0) && (
                            <span className='flex h-5 min-w-5 items-center justify-center rounded-full bg-honey px-1.5 text-[10px] font-semibold text-forest'>
                                {selectedCategories.length + activeSubcategories.length}
                            </span>
                        )}
                    </button>

                    <div className='relative'>
                        <label htmlFor='collection-sort' className='sr-only'>
                            Sort products
                        </label>
                        <select
                            id='collection-sort'
                            value={sortType}
                            onChange={(event) => setSortType(event.target.value)}
                            className='appearance-none rounded-full border border-sand bg-ivory py-2.5 pr-10 pl-4 font-sans text-[11px] font-semibold tracking-[0.12em] text-forest uppercase transition-colors duration-300 hover:border-honey focus:border-honey focus:outline-none focus:ring-2 focus:ring-honey/20'
                        >
                            {sortOptions.map((option) => (
                                <option key={option.value} value={option.value}>
                                    {option.label}
                                </option>
                            ))}
                        </select>
                        <FiChevronDown
                            size={14}
                            strokeWidth={1.8}
                            aria-hidden='true'
                            className='pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-olive'
                        />
                    </div>
                </div>
            </div>

            <div className='mt-8 flex flex-col gap-8 lg:mt-10 lg:flex-row lg:gap-10'>
                <aside className='lg:w-64 lg:shrink-0'>
                    <div
                        id='collection-filters'
                        className={`${showFilter ? 'block' : 'hidden'} rounded-2xl border border-sand/70 bg-[#fbf8f1] p-5 sm:p-6 lg:sticky lg:top-28 lg:block`}
                    >
                        <div className='flex items-center justify-between gap-4'>
                            <h2 className='font-serif text-xl text-forest'>Filters</h2>
                            {hasActiveFilters && (
                                <button
                                    type='button'
                                    onClick={clearFilters}
                                    className='font-sans text-[11px] font-semibold tracking-[0.12em] text-clay uppercase transition-colors duration-200 hover:text-forest focus-visible:outline-none focus-visible:text-forest'
                                >
                                    Clear All
                                </button>
                            )}
                        </div>

                        <div className='mt-6'>
                            <h3 className='font-sans text-[10px] font-semibold tracking-[0.22em] text-clay uppercase'>
                                Categories
                            </h3>
                            <div className='mt-3 space-y-1'>
                                {categoryList.map((category) => {
                                    const checked = selectedCategories.includes(category)
                                    return (
                                        <FilterCheckbox
                                            key={category}
                                            id={`category-${category}`}
                                            label={category}
                                            checked={checked}
                                            onChange={() => toggleCategory(category)}
                                        />
                                    )
                                })}
                            </div>
                        </div>

                        {availableSubcategories.length > 0 && (
                            <div className='mt-7 border-t border-sand/60 pt-6'>
                                <h3 className='font-sans text-[10px] font-semibold tracking-[0.22em] text-clay uppercase'>
                                    Subcategories
                                </h3>
                                <div className='mt-3 space-y-1'>
                                    {availableSubcategories.map((subcategory) => {
                                        const checked = activeSubcategories.includes(subcategory)
                                        return (
                                            <FilterCheckbox
                                                key={subcategory}
                                                id={`subcategory-${subcategory}`}
                                                label={subcategory}
                                                checked={checked}
                                                onChange={() => toggleSubcategory(subcategory)}
                                            />
                                        )
                                    })}
                                </div>
                            </div>
                        )}

                        <div className='mt-7 border-t border-sand/60 pt-5 lg:hidden'>
                            <button
                                type='button'
                                onClick={() => setShowFilter(false)}
                                className='inline-flex w-full items-center justify-center gap-2 rounded-full bg-forest px-4 py-2.5 font-sans text-[11px] font-semibold tracking-[0.14em] text-ivory uppercase transition-colors duration-300 hover:bg-[#1b3826]'
                            >
                                Show Products
                            </button>
                        </div>
                    </div>
                </aside>

                <div className='min-w-0 flex-1'>
                    <div className='mb-6 flex flex-wrap items-center justify-between gap-3'>
                        <p className='font-sans text-sm text-olive'>
                            Showing <span className='font-medium text-forest'>{filteredProducts.length}</span>{' '}
                            {filteredProducts.length === 1 ? 'product' : 'products'}
                        </p>

                        {hasActiveFilters && (
                            <div className='flex flex-wrap gap-2'>
                                {selectedCategories.map((category) => (
                                    <button
                                        key={category}
                                        type='button'
                                        onClick={() => toggleCategory(category)}
                                        className='inline-flex items-center gap-1.5 rounded-full border border-sand bg-ivory px-3 py-1.5 font-sans text-[11px] text-olive transition-colors duration-200 hover:border-honey hover:text-forest'
                                    >
                                        {category}
                                        <FiX size={12} strokeWidth={1.8} aria-hidden='true' />
                                    </button>
                                ))}
                                {activeSubcategories.map((subcategory) => (
                                    <button
                                        key={subcategory}
                                        type='button'
                                        onClick={() => toggleSubcategory(subcategory)}
                                        className='inline-flex items-center gap-1.5 rounded-full border border-sand bg-ivory px-3 py-1.5 font-sans text-[11px] text-olive transition-colors duration-200 hover:border-honey hover:text-forest'
                                    >
                                        {subcategory}
                                        <FiX size={12} strokeWidth={1.8} aria-hidden='true' />
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    {filteredProducts.length > 0 ? (
                        <div className='grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 sm:gap-x-6 sm:gap-y-10 xl:grid-cols-4'>
                            {filteredProducts.map((product) => (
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
                                        {product.bestSeller && (
                                            <span className='absolute right-3 top-3 rounded-full bg-forest px-2.5 py-1 font-sans text-[9px] font-semibold tracking-[0.14em] text-[#efe3c4] uppercase'>
                                                Bestseller
                                            </span>
                                        )}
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
                    ) : (
                        <div className='rounded-2xl border border-sand/70 bg-[#fbf8f1] px-6 py-14 text-center'>
                            <p className='font-serif text-2xl text-forest'>No products found</p>
                            <p className='mt-3 font-sans text-sm leading-6 text-olive'>
                                Try adjusting or clearing your filters to explore more natural products.
                            </p>
                            <button
                                type='button'
                                onClick={clearFilters}
                                className='mt-6 inline-flex items-center justify-center rounded-full bg-forest px-6 py-3 font-sans text-[11px] font-semibold tracking-[0.14em] text-ivory uppercase transition-colors duration-300 hover:bg-[#1b3826] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-honey focus-visible:ring-offset-2 focus-visible:ring-offset-ivory'
                            >
                                Clear Filters
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </section>
    )
}

export default Collection