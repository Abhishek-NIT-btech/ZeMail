import { useState, useEffect, useCallback } from 'react';
import { searchEmails } from '../api/apiClient';

export const useEmails = () => {
  const [emails, setEmails] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // State for search and filters
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({
    accountId: '',
    folder: '',
  });

  // Function to fetch emails, wrapped in useCallback
  const fetchEmails = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      // Build search params
      const params = {
        q: searchTerm,
        ...filters,
      };
      
      const response = await searchEmails(params);
      setEmails(response.data);
    } catch (err) {
      console.error('Failed to fetch emails:', err);
      setError('Failed to load emails. Please try again.');
    } finally {
      setLoading(false);
    }
  }, [searchTerm, filters]); // Re-run only if search/filters change

  // Initial fetch on component mount
  useEffect(() => {
    fetchEmails();
  }, [fetchEmails]); // The dependency is the memoized function

  // Function to manually trigger a refetch
  const refetch = () => {
    fetchEmails();
  };

  return {
    emails,
    loading,
    error,
    setSearchTerm, // Give this to SearchBar
    setFilters,    // Give this to Sidebar
    refetch,
  };
};