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

export const Mail = (props) => (
  <Icon {...props}>
    <rect width='20' height='16' x='2' y='4' rx='2' />
    <path d='m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7' />
  </Icon>
)

export const Lock = (props) => (
  <Icon {...props}>
    <rect width='18' height='11' x='3' y='11' rx='2' ry='2' />
    <path d='M7 11V7a5 5 0 0 1 10 0v4' />
  </Icon>
)

export const Eye = (props) => (
  <Icon {...props}>
    <path d='M2.06 12.35a1 1 0 0 1 0-.7 10.75 10.75 0 0 1 19.88 0 1 1 0 0 1 0 .7 10.75 10.75 0 0 1-19.88 0' />
    <circle cx='12' cy='12' r='3' />
  </Icon>
)

export const EyeOff = (props) => (
  <Icon {...props}>
    <path d='M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68' />
    <path d='M6.61 6.61A13.52 13.52 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61' />
    <line x1='2' x2='22' y1='2' y2='22' />
    <path d='M14.12 14.12a3 3 0 1 1-4.24-4.24' />
  </Icon>
)

export const ArrowRight = (props) => (
  <Icon {...props}>
    <path d='M5 12h14' />
    <path d='m12 5 7 7-7 7' />
  </Icon>
)

export const ShieldCheck = (props) => (
  <Icon {...props}>
    <path d='M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z' />
    <path d='m9 12 2 2 4-4' />
  </Icon>
)

export const ImagePlus = (props) => (
  <Icon {...props}>
    <path d='M16 5h6' />
    <path d='M19 2v6' />
    <path d='M21 11.5V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7.5' />
    <path d='m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21' />
    <circle cx='9' cy='9' r='2' />
  </Icon>
)

export const Trash2 = (props) => (
  <Icon {...props}>
    <path d='M3 6h18' />
    <path d='M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6' />
    <path d='M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2' />
    <line x1='10' x2='10' y1='11' y2='17' />
    <line x1='14' x2='14' y1='11' y2='17' />
  </Icon>
)

export const Check = (props) => (
  <Icon {...props}>
    <path d='M20 6 9 17l-5-5' />
  </Icon>
)

export const Plus = (props) => (
  <Icon {...props}>
    <path d='M5 12h14' />
    <path d='M12 5v14' />
  </Icon>
)

export const AlertCircle = (props) => (
  <Icon {...props}>
    <circle cx='12' cy='12' r='10' />
    <line x1='12' x2='12' y1='8' y2='12' />
    <line x1='12' x2='12.01' y1='16' y2='16' />
  </Icon>
)

export const RotateCcw = (props) => (
  <Icon {...props}>
    <path d='M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8' />
    <path d='M3 3v5h5' />
  </Icon>
)
