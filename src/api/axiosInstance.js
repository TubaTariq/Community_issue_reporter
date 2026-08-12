import axios from 'axios';

const api = axios.create({
  baseURL: 'https://6a78b462f0f1cdf392248306.mockapi.io/',
});

export default api;