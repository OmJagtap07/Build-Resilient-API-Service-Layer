import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request Interceptor: Attach authentication token automatically
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('auth_token');
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response Interceptor: Handle global errors like 401
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      // Server responded with a status code outside the 2xx range
      if (error.response.status === 401) {
        console.warn('Global 401 handler triggered: Session expired or unauthorized.');
        // If we had a global store/context or router, we would dispatch a logout or redirect here.
      } else if (error.response.status === 403) {
        console.warn('Global 403 handler triggered: Forbidden action.');
      } else if (error.response.status >= 500) {
        console.warn('Global 5xx handler triggered: Server error.');
      }
    } else if (error.request) {
      console.warn('Network error: No response received.');
    } else {
      console.warn('Request setup error:', error.message);
    }
    return Promise.reject(error);
  }
);

// Named service functions
export const getProducts = () => api.get('/products').then((res) => res.data);

export const getCategories = () => api.get('/products/categories').then((res) => res.data);

export const getProduct = (id) => api.get(`/products/${id}`).then((res) => res.data);

export const getProductsByCategory = (category) => api.get(`/products/category/${category}`).then((res) => res.data);

export const addToCart = (payload) => api.post('/carts', payload).then((res) => res.data);

export const getUserCart = (userId) => api.get(`/carts/user/${userId}`).then((res) => res.data);

export const removeFromCart = (cartId) => api.delete(`/carts/${cartId}`).then((res) => res.data);

export const getUser = (userId) => api.get(`/users/${userId}`).then((res) => res.data);

export const updateUser = (userId, payload) => api.put(`/users/${userId}`, payload).then((res) => res.data);

export const submitReview = (payload) => api.post('/users', payload).then((res) => res.data);

export default api;
