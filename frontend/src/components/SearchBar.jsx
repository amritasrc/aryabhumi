import { useContext, useEffect, useRef } from 'react'
import { FiSearch, FiX } from 'react-icons/fi'
import { useLocation } from 'react-router-dom'
import { ShopContext } from '../context/ShopContext'

const SearchBar = () => {
    const { search, setSearch, showSearch, setShowSearch } = useContext(ShopContext)
    const inputRef = useRef(null)
    const location = useLocation()
    const isCollectionPage = location.pathname.includes('/collection')

    useEffect(() => {
        if (showSearch) inputRef.current?.focus()
    }, [showSearch])

    if (!showSearch) return null

    const handleClose = () => {
        setShowSearch(false)
        setSearch('')
    }

    const handleClear = () => {
        setSearch('')
        inputRef.current?.focus()
    }

    return (
        <div className='border-b border-sand/60 bg-[#fbf8f1]/95 backdrop-blur-sm'>
            <div className='px-4 py-3 sm:px-[5vw] md:px-[7vw] lg:px-[9vw]'>
                <form
                    role='search'
                    onSubmit={(event) => event.preventDefault()}
                    className='mx-auto flex max-w-2xl items-center gap-3'
                >
                    <div className='relative flex-1'>
                        <FiSearch
                            size={18}
                            strokeWidth={1.6}
                            aria-hidden='true'
                            className='pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-honey'
                        />
                        <input
                            ref={inputRef}
                            type='search'
                            value={search}
                            onChange={(event) => setSearch(event.target.value)}
                            placeholder='Search for honey, pickles, herbal products...'
                            aria-label='Search products'
                            className='h-11 w-full rounded-full border border-sand bg-ivory pl-11 pr-11 font-sans text-sm text-forest placeholder:text-olive/60 transition-colors duration-300 focus:border-honey focus:outline-none focus:ring-2 focus:ring-honey/20'
                        />
                        {search && (
                            <button
                                type='button'
                                onClick={handleClear}
                                aria-label='Clear search'
                                className='absolute right-3 top-1/2 inline-flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-olive transition-colors duration-200 hover:bg-honey/10 hover:text-forest focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-honey/50'
                            >
                                <FiX size={15} strokeWidth={1.8} />
                            </button>
                        )}
                    </div>

                    <button
                        type='button'
                        onClick={handleClose}
                        aria-label='Close search'
                        className='inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-sand text-olive transition-colors duration-300 hover:border-honey hover:bg-honey/10 hover:text-forest focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-honey/50'
                    >
                        <FiX size={18} strokeWidth={1.6} />
                    </button>
                </form>

                {!isCollectionPage && search.trim() && (
                    <p className='mx-auto mt-2 max-w-2xl px-1 font-sans text-xs text-olive'>
                        Showing results on the Collection page.
                    </p>
                )}
            </div>
        </div>
    )
}

export default SearchBar