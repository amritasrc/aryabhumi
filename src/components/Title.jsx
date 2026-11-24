const Title = ({
    text1,
    text2,
    subtitle,
    eyebrow,
    align = 'left',
    className = '',
    id,
    as: Heading = 'h2',
}) => {
    const centered = align === 'center'

    return (
        <div
            className={`flex flex-col ${centered ? 'mx-auto items-center text-center' : 'items-start text-left'} ${className}`}
        >
            {eyebrow && (
                <div className={`flex items-center gap-3 ${centered ? 'justify-center' : ''}`}>
                    <span aria-hidden='true' className='h-px w-7 bg-honey sm:w-9' />
                    <span className='font-sans text-[10px] font-semibold tracking-[0.28em] text-clay uppercase'>
                        {eyebrow}
                    </span>
                </div>
            )}

            <Heading
                id={id}
                className='mt-4 font-serif text-3xl leading-tight tracking-tight text-forest sm:text-4xl lg:text-[2.75rem]'
            >
                {text1}
                {text2 && <> <span className='italic text-clay'>{text2}</span></>}
            </Heading>

            {subtitle && (
                <p className={`mt-3 max-w-xl font-sans text-sm leading-7 text-olive sm:text-base ${centered ? 'mx-auto' : ''}`}>
                    {subtitle}
                </p>
            )}
        </div>
    )
}

export default Title
