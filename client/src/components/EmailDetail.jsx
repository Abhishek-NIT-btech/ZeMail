import React, { useState } from 'react';
import AiSuggest from './AiSuggest';

export default function EmailDetail({ email }) {
  const [showAiReply, setShowAiReply] = useState(false);

  if (!email) {
    return <div className="email-detail empty">Select an email to read.</div>;
  }

  return (
    <div className="email-detail">
      <div className="detail-header">
        <h3>{email.subject}</h3>
        <p><strong>From:</strong> {email.from}</p>
        <p><strong>To:</strong> {email.to}</p>
        <p><strong>Category:</strong> {email.category}</p>
      </div>
      
      {/* Render the email body as plain text */}
      <pre className="email-body">{email.body}</pre>
      
      <div className="email-actions">
        <button onClick={() => setShowAiReply(!showAiReply)}>
          {showAiReply ? 'Hide AI Suggestion' : '✨ Suggest Reply'}
        </button>
      </div>
      
      {showAiReply && <AiSuggest emailId={email.id} />}
    </div>
  );
}