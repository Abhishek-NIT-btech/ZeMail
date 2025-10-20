import React from 'react';

// This is the child component for the list
function EmailListItem({ email, onSelect, isSelected }) {
  const getCategoryColor = (category) => {
    switch (category) {
      case 'Interested': return '#2ecc71';
      case 'Not Interested': return '#e74c3c';
      case 'Meeting Booked': return '#3498db';
      default: return '#95a5a6';
    }
  };

  return (
    <div
      className={`email-list-item ${isSelected ? 'selected' : ''}`}
      onClick={() => onSelect(email)}
    >
      <div className="email-header">
        <span className="email-from">{email.from}</span>
        <span
          className="email-category"
          style={{ backgroundColor: getCategoryColor(email.category) }}
        >
          {email.category}
        </span>
      </div>
      <div className="email-subject">{email.subject}</div>
      <div className="email-snippet">{email.body.substring(0, 100)}...</div>
    </div>
  );
}

// This is the main list component
export default function EmailList({ emails, loading, error, onEmailSelect, selectedEmailId }) {
  if (loading) {
    return <div className="email-list loading">Loading emails...</div>;
  }

  if (error) {
    return <div className="email-list error">{error}</div>;
  }

  if (emails.length === 0) {
    return <div className="email-list empty">No emails found.</div>;
  }

  return (
    <div className="email-list">
      {emails.map((email) => (
        <EmailListItem
          key={email.id} // Make sure your backend provides a unique ID
          email={email}
          onSelect={onEmailSelect}
          isSelected={selectedEmailId === email.id}
        />
      ))}
    </div>
  );
}