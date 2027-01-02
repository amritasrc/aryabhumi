import { createContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from 'axios';
import { toast } from 'react-toastify';

export const ShopContext = createContext();

const generateOrderId = () =>
    `ARY-${Date.now().toString(36).toUpperCase()}${Math.random().toString(36).slice(2, 5).toUpperCase()}`;

// Builds the COD order payload expected by POST /api/order/place (`items`, `amount`,
// `address`) together with display fields for the Orders page. Item snapshots keep
// the order readable even after products or prices change in the catalog.
const createOrderFromCart = (cartData, deliveryFee, address) => {
    const items = [];

    for (const productId in cartData) {
        for (const size in cartData[productId]) {
            const quantity = cartData[productId][size];
            if (!quantity || quantity <= 0) continue;

            const product = products.find((item) => item.id === productId);
            if (!product) continue;

            items.push({
                productId,
                name: product.name,
                image: product.image,
                category: product.category,
                size,
                quantity,
                price: product.price,
            });
        }
    }

    if (items.length === 0) return null;

    const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const deliveryFeeAmount = subtotal > 0 ? deliveryFee : 0;

    return {
        id: generateOrderId(),
        date: new Date().toISOString(),
        status: 'Order Placed',
        amount: subtotal + deliveryFeeAmount,
        subtotal,
        deliveryFee: deliveryFeeAmount,
        paymentMethod: 'COD',
        payment: false,
        address,
        items,
    };
};

// Backend products use `_id` and store images as an array. The UI expects a
// single `id` and a string `image`, so normalize the shape once here.
const normalizeProduct = (product) => {
    const images = (Array.isArray(product.image) ? product.image : [product.image]).filter(Boolean);

    return {
        ...product,
        id: product.id || product._id,
        image: images[0] || '',
        images,
    };
};

const ShopContextProvider = (props) => {

    const currency = '₹';
    const delivery_fee = 10;
    const backendUrl = import.meta.env.VITE_BACKEND_URL
    const [search, setSearch] = useState("");
    const [showSearch, setShowSearch] = useState(false);
    const [cartItems, setCartItems] = useState({});
    const [orders, setOrders] = useState([]);
    const [products, setProducts] = useState([]);
    const [productsError, setProductsError] = useState("");
    const [loadingProducts, setLoadingProducts] = useState(true);
    const [token, setToken] = useState(
        () => localStorage.getItem('token') || sessionStorage.getItem('token') || ''
    );
    const navigate = useNavigate();

    const addToCart = async (itemId, size) => {

        let cartData = structuredClone(cartItems);

        if (cartData[itemId]) {
            if (cartData[itemId][size]) {
                cartData[itemId][size] += 1;
            }
            else {
                cartData[itemId][size] = 1;
            }
        }
        else {
            cartData[itemId] = {};
            cartData[itemId][size] = 1;
        }

        setCartItems(cartData);
        toast.success('Added to cart.');

        if (token) {
            try {
                await axios.post(backendUrl + '/api/cart/add', { itemId, size }, { headers: { token } })
            } catch (error) {
                console.log(error);
                toast.error(error.response?.data?.message || 'Unable to sync cart. Please try again.');
            }
        }

    }

    const getCartCount = () => {

        let totalCount = 0;
        for (const items in cartItems) {
            for (const item in cartItems[items]) {
                try {
                    if (cartItems[items][item] > 0) {
                        totalCount += cartItems[items][item]
                    }
                } catch {
                    //ignore any cart malfunctions
                }
            }
        }
        return totalCount;
    }

    const updateQuantity = async (itemId, size, quantity) => {
        let cartData = structuredClone(cartItems);
        cartData[itemId][size] = quantity;
        setCartItems(cartData);

        if (token) {
            await axios.post(backendUrl + '/api/cart/update', { itemId, size, quantity }, { headers: { token } })
        } else {
            console.log(error);
            toast.error(error.response?.data?.message || 'Unable to update cart. Please try again.');
        }
    }

    const getCartAmount = () => {
        let totalAmount = 0;
        for (const itemId in cartItems) {
            const itemInfo = products.find((product) => product.id === itemId);
            if (!itemInfo) continue;
            for (const size in cartItems[itemId]) {
                try {
                    if (cartItems[itemId][size] > 0) {
                        totalAmount += itemInfo.price * cartItems[itemId][size];
                    }
                } catch {
                    // ignore malformed cart entries
                }
            }
        }
        return totalAmount;
    }

    // Places a Cash on Delivery order through POST /api/order/place. The backend
    // clears the stored cart on success; the local order record keeps the Orders
    // page up to date until fetching user orders from the backend is implemented.
    const placeOrder = async (details = {}) => {
        const order = createOrderFromCart(cartItems, delivery_fee, details.customer || null);
        if (!order) {
            toast.error('Your cart is empty.');
            return null;
        }

        if (!token) {
            toast.error('Please log in to place an order.');
            return null;
        }

        try {
            const response = await axios.post(
                backendUrl + '/api/order/place',
                {
                    items: order.items,
                    amount: order.amount,
                    address: order.address,
                },
                { headers: { token } }
            );

            if (!response.data.success) {
                toast.error(response.data.message || 'Unable to place order. Please try again.');
                return null;
            }

            setOrders((previousOrders) => [order, ...previousOrders]);
            setCartItems({});
            toast.success(response.data.message || 'Order placed successfully.');
            return order;
        } catch (error) {
            console.log(error);
            toast.error(error.response?.data?.message || 'Unable to place order. Please try again.');
            return null;
        }
    };

    useEffect(() => {
        // intentional no-op (removed debug console.log)
    }, [cartItems])

    const getProductsData = async () => {
        try {
            setLoadingProducts(true);
            setProductsError("");

            const response = await axios.get(backendUrl + '/api/product/list');

            if (response.data.success) {
                setProducts((response.data.products || []).map(normalizeProduct));
            } else {
                const message = response.data.message || "Failed to load products. Please try again.";
                setProductsError(message);
                toast.error(message);
            }
        } catch (error) {
            console.error("Error fetching products:", error);
            const message = error.response?.data?.message || "Unable to reach the server. Please check your connection and try again.";
            setProductsError(message);
            toast.error(message);
        } finally {
            setLoadingProducts(false);
        }
    }

    const getUserCart = async (token) => {
        try {
            const response = await axios.post(backendUrl + '/api/cart/get', {}, { headers: { token } });
            if (response.data.success) {
                setCartItems(response.data.cartData)
            }
        } catch (error) {
            console.log(error);
            toast.error(error.response?.data?.message || 'Unable to get cart. Please try again.');
        }
    }

    // Fetch the current user's orders from the backend
    const getUserOrders = async (token) => {
        try {
            const response = await axios.post(backendUrl + '/api/order/userOrder', {}, { headers: { token } });
            if (response.data.success) {
                setOrders(response.data.orders || []);
            }
        } catch (error) {
            console.log(error);
            toast.error(error.response?.data?.message || 'Unable to get orders.');
        }
    }

    // Fetch all orders (admin only) from the backend
    const getAllOrders = async (token) => {
        try {
            const response = await axios.post(backendUrl + '/api/order/list', {}, { headers: { token } });
            if (response.data.success) {
                setOrders(response.data.orders || []);
            }
        } catch (error) {
            console.log(error);
            toast.error(error.response?.data?.message || 'Unable to get orders.');
        }
    }

    useEffect(() => {
        getProductsData();
    }, [])

    useEffect(() => {
        if (token) {
            getUserCart(token);
        } else {
            setCartItems({});
        }
    }, [token]);

    // Auth tokens are stored in localStorage when the user wants to stay signed
    // in, otherwise only for the current browser session.
    const saveAuthToken = (authToken, remember) => {
        localStorage.removeItem('token');
        sessionStorage.removeItem('token');

        const storage = remember ? localStorage : sessionStorage;
        storage.setItem('token', authToken);
        setToken(authToken);
    };

    const login = async (email, password, remember = false) => {
        const response = await axios.post(backendUrl + '/api/user/login', { email, password });

        if (!response.data.success) {
            throw new Error(response.data.message || 'Invalid email or password.');
        }

        saveAuthToken(response.data.token, remember);
        toast.success('Logged in successfully.');
    };

    const signup = async (name, email, password) => {
        const response = await axios.post(backendUrl + '/api/user/register', { name, email, password });

        if (!response.data.success) {
            throw new Error(response.data.message || 'Unable to create your account.');
        }

        // New accounts stay signed in across visits.
        saveAuthToken(response.data.token, true);
        toast.success('Account created successfully.');
    };

    const logout = () => {
        localStorage.removeItem('token');
        sessionStorage.removeItem('token');
        setToken('');
        toast.success('Logged out successfully.');
    };

    const value = {
        products, productsError, loadingProducts, getProductsData, currency, delivery_fee, search,
        setSearch, showSearch, setShowSearch, cartItems, addToCart, getCartCount, updateQuantity,
        getCartAmount, orders, placeOrder, navigate, backendUrl, token, login, signup, logout,
        getUserOrders, getAllOrders
    }

    return (
        <ShopContext.Provider value={value}>
            {props.children}
        </ShopContext.Provider>
    )
}

export default ShopContextProvider;