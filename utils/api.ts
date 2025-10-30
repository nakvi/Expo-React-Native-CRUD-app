import axios from 'axios';
    
const api = axios.create({
  baseURL: 'https://crudcrud.com/api/bee05953f7c647779c3e640190973ea6',
  headers: {
    'Content-Type': 'application/json',
  },
});

export default api;
