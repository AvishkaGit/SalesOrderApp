import api from './api';
export const getItems = ()=> api.get('/items').then(r=>r.data);
