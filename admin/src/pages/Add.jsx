import { useEffect, useMemo, useRef, useState } from 'react'
import axios from 'axios'
import { backendUrl, currency } from '../App'
import { categories, products } from '../assets/assets'
import {
  AlertCircle,
  Check,
  ChevronDown,
  ImagePlus,
  PackagePlus,
  Plus,
  Trash2,
} from '../components/icons'

const MAX_IMAGES = 4
const MAX_IMAGE_SIZE = 5 * 1024 * 1024
const ACCEPTED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp']
const SIZE_ORDER = ['100g', '200g', '250g', '500g', '1kg', '100ml', '200ml', '250ml', '500ml', '1L']

const emptySlots = () => Array.from({ length: MAX_IMAGES }, () => null)

const fieldLabelClass =
  'mb-2 block text-[10px] font-semibold uppercase tracking-[0.16em] text-brown/70 sm:text-[11px]'
const inputClass =
  'h-12 w-full rounded-xl border border-sand bg-cream/40 px-4 text-sm text-brown transition-all duration-200 placeholder:text-brown/35 hover:border-sage/40 focus:border-sage focus:bg-white focus:outline-none focus:ring-2 focus:ring-sage/20'
const textareaClass =
  'min-h-32 w-full resize-y rounded-xl border border-sand bg-cream/40 px-4 py-3 text-sm leading-relaxed text-brown transition-all duration-200 placeholder:text-brown/35 hover:border-sage/40 focus:border-sage focus:bg-white focus:outline-none focus:ring-2 focus:ring-sage/20'
const invalidClass = 'border-red-300 hover:border-red-300 focus:border-red-400 focus:ring-red-200/60'
const errorTextClass = 'mt-1.5 text-xs font-medium text-red-600'

const Add = ({ token }) => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    category: '',
    subCategory: '',
    price: '',
    offerPrice: '',
    bestSeller: false,
  })
  const [selectedSizes, setSelectedSizes] = useState([])
  const [customSize, setCustomSize] = useState('')
  const [customSizeError, setCustomSizeError] = useState('')
  const [images, setImages] = useState(emptySlots)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState({ type: '', message: '' })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const imagesRef = useRef(images)

  useEffect(() => {
    imagesRef.current = images
  }, [images])

  // Revoke any preview URLs still alive when the page unmounts.
  useEffect(() => {
    return () => {
      imagesRef.current.forEach((image) => {
        if (image?.preview) URL.revokeObjectURL(image.preview)
      })
    }
  }, [])

  const sizeOptions = useMemo(() => {
    const unique = [...new Set(products.flatMap((product) => product.sizes))]
    return unique.sort((a, b) => {
      const aIndex = SIZE_ORDER.indexOf(a)
      const bIndex = SIZE_ORDER.indexOf(b)
      return (aIndex === -1 ? SIZE_ORDER.length : aIndex) - (bIndex === -1 ? SIZE_ORDER.length : bIndex)
    })
  }, [])

  const allSizeOptions = useMemo(() => {
    const customSizes = selectedSizes.filter((size) => !sizeOptions.includes(size))
    return [...sizeOptions, ...customSizes]
  }, [selectedSizes, sizeOptions])

  const subCategoryOptions = useMemo(() => {
    const source = formData.category
      ? products.filter((product) => product.category === formData.category)
      : products
    return [...new Set(source.map((product) => product.subCategory))]
  }, [formData.category])

  const selectedImageCount = images.filter(Boolean).length

  const clearFieldError = (field) => {
    setErrors((current) => {
      if (!current[field]) return current
      const next = { ...current }
      delete next[field]
      return next
    })
  }

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target
    setFormData((current) => ({
      ...current,
      ...(name === 'category' ? { subCategory: '' } : null),
      [name]: type === 'checkbox' ? checked : value,
    }))
    clearFieldError(name)
  }

  const toggleSize = (size) => {
    setSelectedSizes((current) =>
      current.includes(size) ? current.filter((item) => item !== size) : [...current, size]
    )
    clearFieldError('sizes')
  }

  const handleCustomSizeChange = (event) => {
    setCustomSize(event.target.value)
    if (customSizeError) setCustomSizeError('')
  }

  const addCustomSize = () => {
    const size = customSize.trim().replace(/\s+/g, ' ')

    if (!size) {
      setCustomSizeError('Enter a size, e.g. 750g or 1.5L.')
      return
    }

    if (size.length > 20) {
      setCustomSizeError('Size should be 20 characters or fewer.')
      return
    }

    const existing = allSizeOptions.find((option) => option.toLowerCase() === size.toLowerCase())

    if (existing) {
      if (!selectedSizes.includes(existing)) {
        setSelectedSizes((current) => [...current, existing])
        setCustomSize('')
        setCustomSizeError('')
        clearFieldError('sizes')
        return
      }
      setCustomSizeError('This size is already selected.')
      return
    }

    setSelectedSizes((current) => [...current, size])
    setCustomSize('')
    setCustomSizeError('')
    clearFieldError('sizes')
  }

  const handleCustomSizeKeyDown = (event) => {
    if (event.key !== 'Enter') return
    event.preventDefault()
    addCustomSize()
  }

  const handleImageChange = (index, event) => {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return

    if (!ACCEPTED_IMAGE_TYPES.includes(file.type)) {
      setErrors((current) => ({ ...current, images: 'Please choose a JPG, PNG or WEBP image.' }))
      return
    }

    if (file.size > MAX_IMAGE_SIZE) {
      setErrors((current) => ({ ...current, images: 'Each image must be 5 MB or smaller.' }))
      return
    }

    const previous = images[index]
    if (previous?.preview) URL.revokeObjectURL(previous.preview)

    const next = { file, preview: URL.createObjectURL(file) }
    setImages((current) => current.map((image, slot) => (slot === index ? next : image)))
    clearFieldError('images')
  }

  const removeImage = (index) => {
    const target = images[index]
    if (target?.preview) URL.revokeObjectURL(target.preview)
    setImages((current) => current.map((image, slot) => (slot === index ? null : image)))
  }

  const validate = () => {
    const next = {}

    if (!formData.name.trim()) next.name = 'Product name is required.'
    if (!formData.description.trim()) next.description = 'Product description is required.'
    if (!formData.category) next.category = 'Please select a category.'
    if (!formData.subCategory.trim()) next.subCategory = 'Subcategory is required.'

    const price = Number(formData.price)
    if (!formData.price.trim()) {
      next.price = 'Product price is required.'
    } else if (!Number.isFinite(price) || price <= 0) {
      next.price = 'Enter a valid price greater than 0.'
    }

    if (formData.offerPrice.trim()) {
      const offerPrice = Number(formData.offerPrice)
      if (!Number.isFinite(offerPrice) || offerPrice <= 0) {
        next.offerPrice = 'Enter a valid offer price greater than 0.'
      } else if (Number.isFinite(price) && offerPrice >= price) {
        next.offerPrice = 'Offer price should be less than the product price.'
      }
    }

    if (selectedSizes.length === 0) next.sizes = 'Select at least one size.'
    if (selectedImageCount === 0) next.images = 'Add at least one product image.'

    return next
  }

  const resetForm = () => {
    images.forEach((image) => {
      if (image?.preview) URL.revokeObjectURL(image.preview)
    })
    setFormData({
      name: '',
      description: '',
      category: '',
      subCategory: '',
      price: '',
      offerPrice: '',
      bestSeller: false,
    })
    setSelectedSizes([])
    setCustomSize('')
    setCustomSizeError('')
    setImages(emptySlots())
    setErrors({})
  }

  const handleReset = () => {
    resetForm()
    setStatus({ type: '', message: '' })
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setStatus({ type: '', message: '' })

    const nextErrors = validate()
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    const payload = new FormData()
    payload.append('name', formData.name.trim())
    payload.append('description', formData.description.trim())
    payload.append('price', String(Number(formData.price)))
    if (formData.offerPrice.trim()) {
      payload.append('offerPrice', String(Number(formData.offerPrice)))
    }
    payload.append('category', formData.category)
    payload.append('subCategory', formData.subCategory.trim())
    payload.append('sizes', JSON.stringify(selectedSizes))
    payload.append('bestSeller', String(formData.bestSeller))

    images.forEach((image, index) => {
      if (image?.file) payload.append(`image${index + 1}`, image.file)
    })

    try {
      setIsSubmitting(true)
      const response = await axios.post(`${backendUrl}/api/product/add`, payload, {
        headers: { token },
      })

      if (response.data?.success) {
        setStatus({ type: 'success', message: response.data.message || 'Product added!' })
        resetForm()
      } else {
        setStatus({
          type: 'error',
          message:
            response.data?.message ||
            response.data?.error ||
            'Could not add the product. Please try again.',
        })
      }
    } catch (requestError) {
      setStatus({
        type: 'error',
        message:
          requestError.response?.data?.message ||
          requestError.response?.data?.error ||
          'Unable to reach the server. Please try again.',
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section className='space-y-6'>
      <header className='rounded-3xl border border-sand/70 bg-white/50 px-5 py-6 shadow-[0_22px_52px_-44px_rgba(61,47,36,0.6)] sm:px-7 sm:py-8'>
        <p className='text-[10px] font-semibold uppercase tracking-[0.24em] text-sage-deep'>
          Catalog
        </p>
        <h1 className='mt-2 font-serif text-2xl text-brown sm:text-3xl'>Add New Product</h1>
        <p className='mt-2 max-w-xl text-sm leading-relaxed text-brown/65'>
          Add a new product to your Aryabhumi store.
        </p>
      </header>

      <form onSubmit={handleSubmit} noValidate className='grid gap-6 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)]'>
        <section
          aria-labelledby='product-images-heading'
          className='h-fit rounded-3xl border border-sand/70 bg-white/70 p-5 shadow-[0_26px_60px_-50px_rgba(61,47,36,0.55)] sm:p-6 lg:sticky lg:top-24'
        >
          <div className='flex items-start justify-between gap-3'>
            <div>
              <h2 id='product-images-heading' className='font-serif text-lg text-brown'>
                Product Images
              </h2>
              <p className='mt-1 text-xs leading-relaxed text-brown/55'>
                JPG, PNG or WEBP up to 5 MB. The first image is the main photo.
              </p>
            </div>
            <span className='shrink-0 rounded-full bg-sage/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-sage-deep'>
              {selectedImageCount}/{MAX_IMAGES}
            </span>
          </div>

          <div className='mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-2'>
            {images.map((image, index) => {
              const inputId = `product-image-${index}`
              return (
                <div key={inputId} className='relative aspect-square'>
                  <input
                    id={inputId}
                    type='file'
                    accept='image/jpeg,image/png,image/webp'
                    onChange={(event) => handleImageChange(index, event)}
                    className='sr-only'
                  />

                  <label
                    htmlFor={inputId}
                    className={
                      image
                        ? 'group relative block h-full w-full cursor-pointer overflow-hidden rounded-2xl border border-sand bg-cream'
                        : 'group flex h-full w-full cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-sand bg-cream/50 text-brown/45 transition-colors duration-200 hover:border-sage/50 hover:bg-cream hover:text-brown/70'
                    }
                  >
                    {image ? (
                      <>
                        <img
                          src={image.preview}
                          alt={`Product image ${index + 1}`}
                          className='h-full w-full object-cover'
                        />
                        <span className='absolute inset-x-0 bottom-0 bg-brown/60 px-2 py-1.5 text-center text-[10px] font-semibold uppercase tracking-[0.12em] text-cream opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100'>
                          Click to replace
                        </span>
                        {index === 0 && (
                          <span className='absolute left-2 top-2 rounded-full bg-honey/95 px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.12em] text-brown'>
                            Main
                          </span>
                        )}
                      </>
                    ) : (
                      <>
                        <span className='flex h-10 w-10 items-center justify-center rounded-full bg-sage/10 text-sage-deep'>
                          <ImagePlus size={18} strokeWidth={1.8} />
                        </span>
                        <span className='text-[11px] font-semibold uppercase tracking-[0.12em]'>
                          Add image
                        </span>
                      </>
                    )}
                  </label>

                  {image && (
                    <button
                      type='button'
                      onClick={() => removeImage(index)}
                      aria-label={`Remove image ${index + 1}`}
                      className='absolute right-2 top-2 z-10 inline-flex h-8 w-8 items-center justify-center rounded-full bg-brown/70 text-cream backdrop-blur-sm transition-colors duration-200 hover:bg-clay focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-honey'
                    >
                      <Trash2 size={14} strokeWidth={1.9} />
                    </button>
                  )}
                </div>
              )
            })}
          </div>

          {errors.images && (
            <p className={errorTextClass} role='alert'>
              {errors.images}
            </p>
          )}
        </section>

        <section
          aria-labelledby='product-details-heading'
          className='rounded-3xl border border-sand/70 bg-white/70 p-5 shadow-[0_26px_60px_-50px_rgba(61,47,36,0.55)] sm:p-6'
        >
          <h2 id='product-details-heading' className='font-serif text-lg text-brown'>
            Product Details
          </h2>
          <p className='mt-1 text-xs leading-relaxed text-brown/55'>
            Fields marked with <span className='text-clay'>*</span> are required.
          </p>

          {status.message && (
            <div
              role={status.type === 'error' ? 'alert' : 'status'}
              className={`mt-5 flex items-start gap-2.5 rounded-xl border px-4 py-3 text-[13px] leading-relaxed ${status.type === 'success'
                ? 'border-sage/30 bg-sage/10 text-sage-dark'
                : 'border-red-200 bg-red-50 text-red-700'
                }`}
            >
              {status.type === 'success' ? (
                <Check size={16} strokeWidth={2.2} className='mt-0.5 shrink-0' />
              ) : (
                <AlertCircle size={16} strokeWidth={2} className='mt-0.5 shrink-0' />
              )}
              <span>{status.message}</span>
            </div>
          )}

          <div className='mt-6 space-y-5'>
            <div>
              <label htmlFor='product-name' className={fieldLabelClass}>
                Product Name <span className='text-clay'>*</span>
              </label>
              <input
                id='product-name'
                name='name'
                type='text'
                value={formData.name}
                onChange={handleChange}
                placeholder='e.g. Pure Natural Honey'
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'product-name-error' : undefined}
                className={`${inputClass} ${errors.name ? invalidClass : ''}`}
              />
              {errors.name && (
                <p id='product-name-error' className={errorTextClass}>
                  {errors.name}
                </p>
              )}
            </div>

            <div>
              <label htmlFor='product-description' className={fieldLabelClass}>
                Product Description <span className='text-clay'>*</span>
              </label>
              <textarea
                id='product-description'
                name='description'
                value={formData.description}
                onChange={handleChange}
                placeholder='Describe the product, its taste, ingredients and benefits.'
                aria-invalid={Boolean(errors.description)}
                aria-describedby={errors.description ? 'product-description-error' : undefined}
                className={`${textareaClass} ${errors.description ? invalidClass : ''}`}
              />
              {errors.description && (
                <p id='product-description-error' className={errorTextClass}>
                  {errors.description}
                </p>
              )}
            </div>

            <div className='grid gap-5 sm:grid-cols-2'>
              <div>
                <label htmlFor='product-category' className={fieldLabelClass}>
                  Category <span className='text-clay'>*</span>
                </label>
                <div className='relative'>
                  <select
                    id='product-category'
                    name='category'
                    value={formData.category}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.category)}
                    aria-describedby={errors.category ? 'product-category-error' : undefined}
                    className={`${inputClass} cursor-pointer appearance-none pr-10 ${errors.category ? invalidClass : ''} ${formData.category ? '' : 'text-brown/45'}`}
                  >
                    <option value=''>Select a category</option>
                    {categories.map((category) => (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    size={16}
                    strokeWidth={1.8}
                    className='pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-brown/45'
                  />
                </div>
                {errors.category && (
                  <p id='product-category-error' className={errorTextClass}>
                    {errors.category}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor='product-subCategory' className={fieldLabelClass}>
                  Subcategory <span className='text-clay'>*</span>
                </label>
                <input
                  id='product-subCategory'
                  name='subCategory'
                  type='text'
                  list='subcategory-suggestions'
                  value={formData.subCategory}
                  onChange={handleChange}
                  placeholder='e.g. Natural Honey'
                  aria-invalid={Boolean(errors.subCategory)}
                  aria-describedby={errors.subCategory ? 'product-subCategory-error' : undefined}
                  className={`${inputClass} ${errors.subCategory ? invalidClass : ''}`}
                />
                <datalist id='subcategory-suggestions'>
                  {subCategoryOptions.map((option) => (
                    <option key={option} value={option} />
                  ))}
                </datalist>
                {errors.subCategory && (
                  <p id='product-subCategory-error' className={errorTextClass}>
                    {errors.subCategory}
                  </p>
                )}
              </div>
            </div>

            <div className='grid gap-5 sm:grid-cols-2'>
              <div>
                <label htmlFor='product-price' className={fieldLabelClass}>
                  Product Price <span className='text-clay'>*</span>
                </label>
                <div className='relative'>
                  <span className='pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-sm text-brown/45'>
                    {currency}
                  </span>
                  <input
                    id='product-price'
                    name='price'
                    type='number'
                    inputMode='decimal'
                    min='0'
                    step='0.01'
                    value={formData.price}
                    onChange={handleChange}
                    placeholder='0.00'
                    aria-invalid={Boolean(errors.price)}
                    aria-describedby={errors.price ? 'product-price-error' : undefined}
                    className={`${inputClass} pl-8 ${errors.price ? invalidClass : ''}`}
                  />
                </div>
                {errors.price && (
                  <p id='product-price-error' className={errorTextClass}>
                    {errors.price}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor='product-offer-price' className={fieldLabelClass}>
                  Offer Price <span className='normal-case tracking-normal'>(optional)</span>
                </label>
                <div className='relative'>
                  <span className='pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-sm text-brown/45'>
                    {currency}
                  </span>
                  <input
                    id='product-offer-price'
                    name='offerPrice'
                    type='number'
                    inputMode='decimal'
                    min='0'
                    step='0.01'
                    value={formData.offerPrice}
                    onChange={handleChange}
                    placeholder='0.00'
                    aria-invalid={Boolean(errors.offerPrice)}
                    aria-describedby={errors.offerPrice ? 'product-offer-price-error' : undefined}
                    className={`${inputClass} pl-8 ${errors.offerPrice ? invalidClass : ''}`}
                  />
                </div>
                {errors.offerPrice && (
                  <p id='product-offer-price-error' className={errorTextClass}>
                    {errors.offerPrice}
                  </p>
                )}
              </div>
            </div>

            <div>
              <span className={fieldLabelClass}>Availability</span>
              <label
                htmlFor='product-bestseller'
                className='flex h-12 cursor-pointer items-center gap-2.5 rounded-xl border border-sand bg-cream/40 px-4 text-sm text-brown/70 transition-colors duration-200 hover:border-sage/40 hover:text-brown sm:max-w-xs'
              >
                <span className='relative flex h-4 w-4 shrink-0 items-center justify-center'>
                  <input
                    id='product-bestseller'
                    name='bestSeller'
                    type='checkbox'
                    checked={formData.bestSeller}
                    onChange={handleChange}
                    className='peer h-4 w-4 cursor-pointer appearance-none rounded border border-sand bg-white transition-colors duration-200 checked:border-sage-deep checked:bg-sage-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage/40 focus-visible:ring-offset-2 focus-visible:ring-offset-white'
                  />
                  <Check
                    size={12}
                    strokeWidth={2.6}
                    className='pointer-events-none absolute text-white opacity-0 transition-opacity duration-200 peer-checked:opacity-100'
                  />
                </span>
                Mark as bestseller
              </label>
            </div>

            <div>
              <div className='flex items-center justify-between gap-2'>
                <span className={fieldLabelClass}>
                  Product Sizes <span className='text-clay'>*</span>
                </span>
                {selectedSizes.length > 0 && (
                  <span className='mb-2 text-[11px] font-medium text-sage-deep'>
                    {selectedSizes.length} selected
                  </span>
                )}
              </div>
              <div
                id='product-sizes'
                role='group'
                aria-label='Product sizes'
                aria-describedby={errors.sizes ? 'product-sizes-error' : undefined}
                className='flex flex-wrap gap-2'
              >
                {allSizeOptions.map((size) => {
                  const isSelected = selectedSizes.includes(size)
                  return (
                    <button
                      key={size}
                      type='button'
                      onClick={() => toggleSize(size)}
                      aria-pressed={isSelected}
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage/40 ${isSelected
                        ? 'border-sage-deep bg-sage-deep text-cream'
                        : 'border-sand bg-cream/50 text-brown/65 hover:border-sage/50 hover:text-brown'
                        }`}
                    >
                      {isSelected && <Check size={12} strokeWidth={2.6} />}
                      {size}
                    </button>
                  )
                })}
              </div>

              <div className='mt-3'>
                <label htmlFor='custom-size' className='sr-only'>
                  Add a custom size
                </label>
                <div className='flex flex-col gap-2 sm:flex-row sm:items-start'>
                  <input
                    id='custom-size'
                    type='text'
                    value={customSize}
                    onChange={handleCustomSizeChange}
                    onKeyDown={handleCustomSizeKeyDown}
                    placeholder='Add a custom size, e.g. 750g'
                    maxLength={20}
                    aria-invalid={Boolean(customSizeError)}
                    aria-describedby={customSizeError ? 'custom-size-error' : undefined}
                    className={`${inputClass} sm:max-w-xs ${customSizeError ? invalidClass : ''}`}
                  />
                  <button
                    type='button'
                    onClick={addCustomSize}
                    className='inline-flex h-12 items-center justify-center gap-1.5 rounded-xl border border-sage/40 bg-sage/10 px-4 text-[11px] font-semibold uppercase tracking-[0.14em] text-sage-deep transition-colors duration-200 hover:border-sage/70 hover:bg-sage/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage/40'
                  >
                    <Plus size={14} strokeWidth={2.2} />
                    Add size
                  </button>
                </div>
                {customSizeError && (
                  <p id='custom-size-error' className={errorTextClass} role='alert'>
                    {customSizeError}
                  </p>
                )}
              </div>

              {errors.sizes && (
                <p id='product-sizes-error' className={errorTextClass}>
                  {errors.sizes}
                </p>
              )}
            </div>
          </div>

          <div className='mt-7 flex flex-col gap-3 border-t border-sand/60 pt-5 sm:flex-row sm:items-center sm:justify-end'>
            <button
              type='button'
              onClick={handleReset}
              disabled={isSubmitting}
              className='inline-flex h-11 items-center justify-center rounded-xl border border-sand bg-transparent px-5 text-[11px] font-semibold uppercase tracking-[0.14em] text-brown/60 transition-colors duration-200 hover:border-sage/40 hover:text-brown focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage/40 disabled:cursor-not-allowed disabled:opacity-60'
            >
              Clear form
            </button>
            <button
              type='submit'
              disabled={isSubmitting}
              className='group inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-sage-deep px-6 text-[11px] font-semibold uppercase tracking-[0.16em] text-cream shadow-[0_16px_30px_-18px_rgba(79,96,69,0.9)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-sage-dark hover:shadow-[0_20px_34px_-16px_rgba(79,96,69,0.85)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-honey focus-visible:ring-offset-2 focus-visible:ring-offset-white disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0 disabled:hover:bg-sage-deep'
            >
              {isSubmitting ? (
                <>
                  <span className='h-4 w-4 animate-spin rounded-full border-2 border-cream/40 border-t-cream' />
                  Adding Product...
                </>
              ) : (
                <>
                  <PackagePlus size={16} strokeWidth={1.9} className='text-honey' />
                  Add Product
                </>
              )}
            </button>
          </div>
        </section>
      </form>
    </section>
  )
}

export default Add
