import { useContext } from 'react'
import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { ShopContext } from '../context/ShopContext'

// Wraps customer-only routes. Guests are sent to the login page with the
// requested location so they can be returned there after signing in.
const ProtectedRoute = () => {
    const { token } = useContext(ShopContext)
    const location = useLocation()

    if (!token) {
        return <Navigate to='/login' state={{ from: location }} replace />
    }

    return <Outlet />
}

export default ProtectedRoute
