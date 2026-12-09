const Icon = ({ children, size = 18, strokeWidth = 1.75, className = '', ...props }) => (
  <svg
    xmlns='http://www.w3.org/2000/svg'
    width={size}
    height={size}
    viewBox='0 0 24 24'
    fill='none'
    stroke='currentColor'
    strokeWidth={strokeWidth}
    strokeLinecap='round'
    strokeLinejoin='round'
    aria-hidden='true'
    focusable='false'
    className={className}
    {...props}
  >
    {children}
  </svg>
)

export const LayoutDashboard = (props) => (
  <Icon {...props}>
    <rect width='7' height='9' x='3' y='3' rx='1' />
    <rect width='7' height='5' x='14' y='3' rx='1' />
    <rect width='7' height='9' x='14' y='12' rx='1' />
    <rect width='7' height='5' x='3' y='16' rx='1' />
  </Icon>
)

export const Package = (props) => (
  <Icon {...props}>
    <path d='m7.5 4.27 9 5.15' />
    <path d='M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z' />
    <path d='m3.3 7 8.7 5 8.7-5' />
    <path d='M12 22V12' />
  </Icon>
)

export const PackagePlus = (props) => (
  <Icon {...props}>
    <path d='M16 16h6' />
    <path d='M19 13v6' />
    <path d='M21 10V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l2-1.14' />
    <path d='m7.5 4.27 9 5.15' />
    <path d='M3.3 7 12 12l8.7-5' />
    <path d='M12 22V12' />
  </Icon>
)

export const ShoppingBag = (props) => (
  <Icon {...props}>
    <path d='M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z' />
    <path d='M3 6h18' />
    <path d='M16 10a4 4 0 0 1-8 0' />
  </Icon>
)

export const User = (props) => (
  <Icon {...props}>
    <path d='M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2' />
    <circle cx='12' cy='7' r='4' />
  </Icon>
)

export const Settings = (props) => (
  <Icon {...props}>
    <path d='M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z' />
    <circle cx='12' cy='12' r='3' />
  </Icon>
)

export const LogOut = (props) => (
  <Icon {...props}>
    <path d='M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4' />
    <polyline points='16 17 21 12 16 7' />
    <line x1='21' x2='9' y1='12' y2='12' />
  </Icon>
)

export const ChevronDown = (props) => (
  <Icon {...props}>
    <path d='m6 9 6 6 6-6' />
  </Icon>
)

export const Menu = (props) => (
  <Icon {...props}>
    <line x1='4' x2='20' y1='6' y2='6' />
    <line x1='4' x2='20' y1='12' y2='12' />
    <line x1='4' x2='20' y1='18' y2='18' />
  </Icon>
)

export const X = (props) => (
  <Icon {...props}>
    <path d='M18 6 6 18' />
    <path d='m6 6 12 12' />
  </Icon>
)
