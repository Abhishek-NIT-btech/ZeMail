import axios from 'axios';

// Get the backend URL from environment variables
const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:5001/api';

const apiClient = axios.create({
  baseURL: BACKEND_URL,
});

// --- Interceptor to add auth token ---
// This is crucial for your authenticated routes
apiClient.interceptors.request.use(
  (config) => {
    // In a real app, you'd get the token from localStorage
    // const token = localStorage.getItem('authToken');
    // if (token) {
    //   config.headers.Authorization = `Bearer ${token}`;
    // }

    // --- DEMO AUTH: Manually add a demo user ID ---
    // This is temporary! Replace with real auth.
    // This assumes your backend controllers are getting `userId` from `req.body`
    if (config.method === 'post' || config.method === 'get') {
      config.data = {
        ...config.data,
        userId: 'YOUR_DEMO_USER_ID_FROM_MONGODB', // ⚠️ HARDCODED FOR DEMO
      };
    }
    // --- END DEMO AUTH ---

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// --- Email API Calls ---
export const searchEmails = (params) => {
  return apiClient.get('/emails/search', { params });
};

// --- Reply API Calls ---
export const getAiSuggestion = (emailId) => {
  return apiClient.post(`/reply/suggest/${emailId}`);
};

// Add your auth/agenda API calls here later
// export const loginUser = (credentials) => apiClient.post('/auth/login', credentials);

export default apiClient;