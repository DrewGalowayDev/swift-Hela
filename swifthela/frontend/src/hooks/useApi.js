import { useState, useCallback } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000',
});

export const useApi = () => {
  const [isLoading, setIsLoading] = useState(false);

  const request = useCallback(async (method, url, data = null) => {
    setIsLoading(true);
    try {
      const response = await api({ method, url, data });
      return response.data;
    } catch (error) {
      const message =
        error.response?.data?.message ||
        error.response?.data?.errors?.[0]?.message ||
        'Something went wrong. Please try again.';
      toast.error(message);
      throw error;
    } finally {
      setIsLoading(false);
    }
  }, []);

  return { isLoading, request };
};
