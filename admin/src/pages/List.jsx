import { useCallback, useEffect, useState } from 'react'
import axios from 'axios'
import { backendUrl, currency } from '../App'
import { AlertCircle, Package, RotateCcw, Trash2 } from '../components/icons'

const skeletonRows = Array.from({ length: 6 }, (_, index) => index)

const getErrorMessage = (response, fallback) =>
  response?.data?.message || response?.data?.error || fallback

const formatPrice = (value) => {
  const number = Number(value)
  if (Number.isNaN(number)) return value
  return new Intl.NumberFormat('en-IN', {
    maximumFractionDigits: 2,
  }).format(number)
}

const getProductImage = (product) => {
  if (Array.isArray(product.image)) {
    return product.image.find(Boolean) || ''
  }
  return product.image || ''
}

const getOfferPrice = (product) => {
  if (product.offerPrice === undefined || product.offerPrice === null || product.offerPrice === '') {
    return null
  }

  const offerPrice = Number(product.offerPrice)
  const price = Number(product.price)

  if (!Number.isFinite(offerPrice) || offerPrice <= 0) return null
  if (Number.isFinite(price) && offerPrice >= price) return null

  return product.offerPrice
}

const List = ({ token }) => {
  const [list, setList] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')
  const [deletingId, setDeletingId] = useState('')
  const [pendingDelete, setPendingDelete] = useState(null)

  const loadProducts = useCallback(async () => {
    try {
      const response = await axios.get(`${backendUrl}/api/product/list`)
      if (response.data?.success) {
        return {
          ok: true,
          products: Array.isArray(response.data.products) ? response.data.products : [],
        }
      }
      return { ok: false, message: getErrorMessage(response, 'Could not load products.') }
    } catch (requestError) {
      return {
        ok: false,
        message:
          requestError.response?.data?.message ||
          requestError.response?.data?.error ||
          'Unable to reach the server. Please try again.',
      }
    }
  }, [])

  useEffect(() => {
    let cancelled = false

    loadProducts().then((result) => {
      if (cancelled) return
      if (result.ok) {
        setList(result.products)
        setError('')
      } else {
        setError(result.message)
      }
      setIsLoading(false)
    })

    return () => {
      cancelled = true
    }
  }, [loadProducts])

  const handleRetry = async () => {
    setIsLoading(true)
    setError('')
    const result = await loadProducts()
    if (result.ok) {
      setList(result.products)
    } else {
      setError(result.message)
    }
    setIsLoading(false)
  }

  const confirmDelete = (product) => {
    if (deletingId) return
    setPendingDelete({
      id: product._id,
      name: product.name || 'this product',
    })
  }

  const handleDelete = async () => {
    if (!pendingDelete?.id) return

    const { id } = pendingDelete
    setDeletingId(id)
    setError('')

    try {
      const response = await axios.post(
        `${backendUrl}/api/product/remove`,
        { id },
        { headers: { token } }
      )

      if (response.data?.success) {
        setList((current) => current.filter((product) => product._id !== id))
        setPendingDelete(null)
      } else {
        setError(getErrorMessage(response, 'Could not delete the product.'))
      }
    } catch (requestError) {
      setError(
        requestError.response?.data?.message ||
          requestError.response?.data?.error ||
          'Unable to delete the product. Please try again.'
      )
    } finally {
      setDeletingId('')
    }
  }

  return (
    <section className='space-y-6'>
      <header className='rounded-3xl border border-sand/70 bg-white/50 px-5 py-6 shadow-[0_22px_52px_-44px_rgba(61,47,36,0.6)] sm:px-7 sm:py-8'>
        <div className='flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between'>
          <div>
            <p className='text-[10px] font-semibold uppercase tracking-[0.24em] text-sage-deep'>
              Catalog
            </p>
            <h1 className='mt-2 font-serif text-2xl text-brown sm:text-3xl'>All Products</h1>
            <p className='mt-2 max-w-xl text-sm leading-relaxed text-brown/65'>
              Manage your Aryabhumi product inventory.
            </p>
          </div>

          {!isLoading && !error && list.length > 0 && (
            <p className='inline-flex w-fit items-center gap-2 rounded-full border border-sand/80 bg-white/70 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-brown/55'>
              <span className='h-1.5 w-1.5 rounded-full bg-honey' />
              {list.length} {list.length === 1 ? 'product' : 'products'}
            </p>
          )}
        </div>
      </header>

      <div className='overflow-hidden rounded-3xl border border-sand/70 bg-white/70 shadow-[0_26px_60px_-50px_rgba(61,47,36,0.55)]'>
        {error && (
          <div
            role='alert'
            className='flex flex-col gap-3 border-b border-red-100 bg-red-50 px-5 py-4 text-[13px] leading-relaxed text-red-700 sm:flex-row sm:items-center sm:justify-between sm:px-6'
          >
            <div className='flex items-start gap-2.5'>
              <AlertCircle size={16} strokeWidth={1.9} className='mt-0.5 shrink-0' />
              <span>{error}</span>
            </div>
            <button
              type='button'
              onClick={handleRetry}
              disabled={isLoading}
              className='inline-flex w-fit items-center gap-2 rounded-full border border-red-200 bg-white px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-red-700 transition-colors duration-200 hover:bg-red-100/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-200 disabled:opacity-60'
            >
              <RotateCcw size={13} strokeWidth={1.8} />
              Retry
            </button>
          </div>
        )}

        {isLoading ? (
          <div className='p-4 sm:p-6'>
            <div className='space-y-3 md:hidden'>
              {skeletonRows.map((row) => (
                <div key={row} className='rounded-2xl border border-sand/60 bg-white/60 p-4'>
                  <div className='flex items-center gap-4'>
                    <div className='h-16 w-16 animate-pulse rounded-2xl bg-sand/60' />
                    <div className='flex-1 space-y-2'>
                      <div className='h-4 w-3/4 animate-pulse rounded bg-sand/60' />
                      <div className='h-3 w-1/3 animate-pulse rounded bg-sand/50' />
                    </div>
                  </div>
                  <div className='mt-4 grid grid-cols-3 gap-3'>
                    <div className='h-4 animate-pulse rounded bg-sand/50' />
                    <div className='h-4 animate-pulse rounded bg-sand/50' />
                    <div className='h-4 animate-pulse rounded bg-sand/50' />
                  </div>
                </div>
              ))}
            </div>

            <div className='hidden md:block'>
              <div className='overflow-hidden rounded-2xl border border-sand/60'>
                <div className='grid grid-cols-[5.5rem_minmax(0,2fr)_minmax(0,1fr)_7rem_7rem_5rem] gap-4 border-b border-sand/70 bg-parchment/70 px-4 py-3'>
                  {['Image', 'Product', 'Category', 'Price', 'Best seller', 'Action'].map((label) => (
                    <div
                      key={label}
                      className='text-[10px] font-semibold uppercase tracking-[0.18em] text-brown/50'
                    >
                      {label}
                    </div>
                  ))}
                </div>
                {skeletonRows.map((row) => (
                  <div
                    key={row}
                    className='grid grid-cols-[5.5rem_minmax(0,2fr)_minmax(0,1fr)_7rem_7rem_5rem] items-center gap-4 border-b border-sand/50 px-4 py-4 last:border-b-0'
                  >
                    <div className='h-14 w-14 animate-pulse rounded-xl bg-sand/60' />
                    <div className='h-4 w-2/3 animate-pulse rounded bg-sand/60' />
                    <div className='h-4 w-1/2 animate-pulse rounded bg-sand/50' />
                    <div className='h-4 w-16 animate-pulse rounded bg-sand/50' />
                    <div className='h-6 w-12 animate-pulse rounded-full bg-sand/50' />
                    <div className='h-9 w-9 animate-pulse rounded-full bg-sand/50' />
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : list.length === 0 && !error ? (
          <div className='px-6 py-14 text-center sm:py-16'>
            <span className='mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-sage/10 text-sage-deep ring-1 ring-inset ring-sage/20'>
              <Package size={24} strokeWidth={1.7} />
            </span>
            <h2 className='mt-4 font-serif text-xl text-brown'>No products yet</h2>
            <p className='mx-auto mt-2 max-w-sm text-sm leading-relaxed text-brown/60'>
              Products you add to your store will appear here.
            </p>
          </div>
        ) : (
          <>
            <div className='space-y-3 p-4 md:hidden'>
              {list.map((product) => {
                const image = getProductImage(product)
                const offerPrice = getOfferPrice(product)
                const isDeleting = deletingId === product._id

                return (
                  <article
                    key={product._id}
                    className='rounded-2xl border border-sand/70 bg-white/70 p-4 shadow-[0_10px_24px_-22px_rgba(61,47,36,0.6)]'
                  >
                    <div className='flex items-start gap-4'>
                      <div className='h-18 w-18 shrink-0 overflow-hidden rounded-2xl border border-sand/70 bg-cream'>
                        {image ? (
                          <img
                            src={image}
                            alt={product.name || 'Product image'}
                            className='h-full w-full object-cover'
                            loading='lazy'
                          />
                        ) : (
                          <div className='flex h-full w-full items-center justify-center text-sage-deep/60'>
                            <Package size={22} strokeWidth={1.6} />
                          </div>
                        )}
                      </div>

                      <div className='min-w-0 flex-1'>
                        <p className='truncate font-medium text-brown'>{product.name || 'Untitled product'}</p>
                        <p className='mt-1 text-[12px] text-brown/55'>{product.category || '—'}</p>
                      </div>

                      <button
                        type='button'
                        onClick={() => confirmDelete(product)}
                        disabled={isDeleting}
                        aria-label={`Delete ${product.name || 'product'}`}
                        className='inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-sand/80 bg-white text-clay transition-colors duration-200 hover:border-clay/30 hover:bg-clay/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay/30 disabled:cursor-not-allowed disabled:opacity-60'
                      >
                        {isDeleting ? (
                          <span className='h-4 w-4 animate-spin rounded-full border-2 border-clay/20 border-t-clay' />
                        ) : (
                          <Trash2 size={16} strokeWidth={1.8} />
                        )}
                      </button>
                    </div>

                    <div className='mt-4 grid grid-cols-2 gap-3 border-t border-sand/60 pt-3'>
                      <div>
                        <p className='text-[10px] font-semibold uppercase tracking-[0.14em] text-brown/45'>
                          Price
                        </p>
                        {offerPrice ? (
                          <div className='mt-1 flex flex-wrap items-baseline gap-x-2'>
                            <p className='text-sm font-semibold text-clay' title='Offer price'>
                              {currency}{formatPrice(offerPrice)}
                            </p>
                            <p className='text-[11px] text-brown/45 line-through'>
                              {currency}{formatPrice(product.price)}
                            </p>
                          </div>
                        ) : (
                          <p className='mt-1 text-sm font-semibold text-brown'>
                            {currency}{formatPrice(product.price)}
                          </p>
                        )}
                      </div>
                      <div>
                        <p className='text-[10px] font-semibold uppercase tracking-[0.14em] text-brown/45'>
                          Best seller
                        </p>
                        <span
                          className={`mt-1 inline-flex items-center rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-widest ${
                            product.bestSeller
                              ? 'bg-honey/15 text-clay ring-1 ring-inset ring-honey/30'
                              : 'bg-sand/50 text-brown/55 ring-1 ring-inset ring-sand'
                          }`}
                        >
                          {product.bestSeller ? 'Yes' : 'No'}
                        </span>
                      </div>
                    </div>
                  </article>
                )
              })}
            </div>

            <div className='hidden md:block'>
              <div className='overflow-x-auto'>
                <table className='min-w-full border-separate border-spacing-0'>
                  <thead>
                    <tr className='bg-parchment/70'>
                      {[
                        { label: 'Image', className: 'w-24' },
                        { label: 'Product', className: '' },
                        { label: 'Category', className: '' },
                        { label: 'Price', className: 'w-28' },
                        { label: 'Best seller', className: 'w-32' },
                        { label: 'Action', className: 'w-24 text-right' },
                      ].map((column) => (
                        <th
                          key={column.label}
                          scope='col'
                          className={`border-b border-sand/70 px-5 py-3.5 text-left text-[10px] font-semibold uppercase tracking-[0.18em] text-brown/50 ${column.className}`}
                        >
                          {column.label}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {list.map((product) => {
                      const image = getProductImage(product)
                      const offerPrice = getOfferPrice(product)
                      const isDeleting = deletingId === product._id

                      return (
                        <tr
                          key={product._id}
                          className='group transition-colors duration-200 hover:bg-cream/70'
                        >
                          <td className='border-b border-sand/50 px-5 py-4 align-middle'>
                            <div className='h-14 w-14 overflow-hidden rounded-xl border border-sand/70 bg-cream'>
                              {image ? (
                                <img
                                  src={image}
                                  alt={product.name || 'Product image'}
                                  className='h-full w-full object-cover'
                                  loading='lazy'
                                />
                              ) : (
                                <div className='flex h-full w-full items-center justify-center text-sage-deep/60'>
                                  <Package size={20} strokeWidth={1.6} />
                                </div>
                              )}
                            </div>
                          </td>
                          <td className='border-b border-sand/50 px-5 py-4 align-middle'>
                            <p className='max-w-xs truncate font-medium text-brown' title={product.name}>
                              {product.name || 'Untitled product'}
                            </p>
                          </td>
                          <td className='border-b border-sand/50 px-5 py-4 align-middle text-sm text-brown/65'>
                            {product.category || '—'}
                          </td>
                          <td className='border-b border-sand/50 px-5 py-4 align-middle'>
                            {offerPrice ? (
                              <div className='flex flex-col'>
                                <span
                                  className='text-sm font-semibold text-clay'
                                  title='Offer price'
                                >
                                  {currency}{formatPrice(offerPrice)}
                                </span>
                                <span className='text-[11px] text-brown/45 line-through'>
                                  {currency}{formatPrice(product.price)}
                                </span>
                              </div>
                            ) : (
                              <span className='text-sm font-semibold text-brown'>
                                {currency}{formatPrice(product.price)}
                              </span>
                            )}
                          </td>
                          <td className='border-b border-sand/50 px-5 py-4 align-middle'>
                            <span
                              className={`inline-flex items-center rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-widest ${
                                product.bestSeller
                                  ? 'bg-honey/15 text-clay ring-1 ring-inset ring-honey/30'
                                  : 'bg-sand/50 text-brown/55 ring-1 ring-inset ring-sand'
                              }`}
                            >
                              {product.bestSeller ? 'Yes' : 'No'}
                            </span>
                          </td>
                          <td className='border-b border-sand/50 px-5 py-4 align-middle text-right'>
                            <button
                              type='button'
                              onClick={() => confirmDelete(product)}
                              disabled={isDeleting}
                              aria-label={`Delete ${product.name || 'product'}`}
                              title='Delete product'
                              className='inline-flex h-9 w-9 items-center justify-center rounded-full border border-transparent text-brown/40 transition-all duration-200 hover:border-clay/20 hover:bg-clay/10 hover:text-clay focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay/30 disabled:cursor-not-allowed disabled:opacity-60'
                            >
                              {isDeleting ? (
                                <span className='h-4 w-4 animate-spin rounded-full border-2 border-clay/20 border-t-clay' />
                              ) : (
                                <Trash2 size={16} strokeWidth={1.8} />
                              )}
                            </button>
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}
      </div>

      {pendingDelete && (
        <div
          className='fixed inset-0 z-70 flex items-center justify-center bg-brown/20 p-4 backdrop-blur-[2px]'
          role='presentation'
          onClick={(event) => {
            if (event.target === event.currentTarget && !deletingId) setPendingDelete(null)
          }}
        >
          <div
            role='dialog'
            aria-modal='true'
            aria-labelledby='delete-product-title'
            aria-describedby='delete-product-description'
            className='w-full max-w-md rounded-3xl border border-sand/80 bg-cream p-6 shadow-[0_30px_70px_-30px_rgba(61,47,36,0.6)]'
          >
            <div className='flex items-start gap-4'>
              <span className='flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-clay/10 text-clay ring-1 ring-inset ring-clay/15'>
                <Trash2 size={18} strokeWidth={1.8} />
              </span>
              <div>
                <p className='text-[10px] font-semibold uppercase tracking-[0.22em] text-clay'>
                  Confirm delete
                </p>
                <h2 id='delete-product-title' className='mt-1 font-serif text-xl text-brown'>
                  Delete product?
                </h2>
                <p
                  id='delete-product-description'
                  className='mt-2 text-sm leading-relaxed text-brown/65'
                >
                  <span className='font-medium text-brown'>{pendingDelete.name}</span> will be
                  removed from your store. This action can&apos;t be undone.
                </p>
              </div>
            </div>

            <div className='mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end'>
              <button
                type='button'
                onClick={() => setPendingDelete(null)}
                disabled={Boolean(deletingId)}
                className='inline-flex h-11 items-center justify-center rounded-xl border border-sand bg-transparent px-5 text-[11px] font-semibold uppercase tracking-[0.14em] text-brown/65 transition-colors duration-200 hover:border-sage/40 hover:text-brown focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage/40 disabled:cursor-not-allowed disabled:opacity-60'
              >
                Cancel
              </button>
              <button
                type='button'
                onClick={handleDelete}
                disabled={Boolean(deletingId)}
                className='inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-clay px-5 text-[11px] font-semibold uppercase tracking-[0.14em] text-cream shadow-[0_16px_30px_-18px_rgba(148,95,51,0.8)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#7f4f2a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-honey focus-visible:ring-offset-2 focus-visible:ring-offset-cream disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0'
              >
                {deletingId ? (
                  <>
                    <span className='h-4 w-4 animate-spin rounded-full border-2 border-cream/40 border-t-cream' />
                    Deleting...
                  </>
                ) : (
                  'Delete product'
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

export default List
