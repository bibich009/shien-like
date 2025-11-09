import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// AI Try-On API
export const tryOnAPI = {
  async tryOn(userImage: File, productImage: string) {
    const formData = new FormData();
    formData.append('userImage', userImage);
    formData.append('productImage', productImage);

    const response = await api.post('/try-on', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });

    return response.data;
  },

  async getTryOnHistory(userId: string) {
    const response = await api.get(`/try-on/history/${userId}`);
    return response.data;
  },
};

// Products API
export const productsAPI = {
  async getProducts(filters?: any) {
    const response = await api.get('/products', { params: filters });
    return response.data;
  },

  async getProduct(id: string) {
    const response = await api.get(`/products/${id}`);
    return response.data;
  },

  async searchProducts(query: string) {
    const response = await api.get('/products/search', { params: { q: query } });
    return response.data;
  },
};

// Reviews API
export const reviewsAPI = {
  async getReviews(productId: string) {
    const response = await api.get(`/reviews/${productId}`);
    return response.data;
  },

  async createReview(data: any) {
    const response = await api.post('/reviews', data);
    return response.data;
  },
};

// Orders API
export const ordersAPI = {
  async createOrder(data: any) {
    const response = await api.post('/orders', data);
    return response.data;
  },

  async getOrders(userId: string) {
    const response = await api.get(`/orders/${userId}`);
    return response.data;
  },

  async getOrder(orderId: string) {
    const response = await api.get(`/orders/detail/${orderId}`);
    return response.data;
  },
};

export default api;
