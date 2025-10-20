import React, { useState, useEffect } from 'react';
import { getAiSuggestion } from '../api/apiClient';

export default function AiSuggest({ emailId }) {
  const [suggestion, setSuggestion] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!emailId) return;

    const fetchSuggestion = async () => {
      setLoading(true);
      setError(null);
      setSuggestion('');
      try {
        const response = await getAiSuggestion(emailId);
        setSuggestion(response.data.suggestion);
      } catch (err) {
        console.error('Failed to get AI suggestion:', err);
        setError('Error generating reply.');
      } finally {
        setLoading(false);
      }
    };

    fetchSuggestion();
  }, [emailId]); // Re-fetch when the emailId changes

  return (
    <div className="ai-suggestion">
      <h4>Suggested Reply:</h4>
      {loading && <p>Generating...</p>}
      {error && <p className="error">{error}</p>}
      {suggestion && (
        <textarea
          readOnly
          value={suggestion}
          rows={10}
        />
      )}
    </div>
  );
}