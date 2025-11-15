import api from './api';
export const getOrders = ()=> api.get('/salesorders').then(r=>r.data);
export const getOrder = (id)=> api.get(`/salesorders/${id}`).then(r=>r.data);
export const createOrder = (dto)=> api.post('/salesorders', dto).then(r=>r.data);
