import React, { useState } from 'react';
import { useEmails } from '../hooks/useEmails';
import Sidebar from '../components/Sidebar';
import EmailList from '../components/EmailList';
import EmailDetail from '../components/EmailDetail';
import SearchBar from '../components/SearchBar';
// You will need to create a simple CSS file for this layout
// import './OneboxPage.css'; 

export default function OneboxPage() {
  const { emails, loading, error, setSearchTerm, setFilters } = useEmails();
  const [selectedEmail, setSelectedEmail] = useState(null);

  // When the list is re-fetched, clear the selected email
  // to avoid showing stale data.
  React.useEffect(() => {
    setSelectedEmail(null);
  }, [emails]);

  return (
    <div className="onebox-layout">
      <Sidebar onFilterChange={setFilters} />
      
      <div className="main-content">
        <SearchBar onSearch={setSearchTerm} />
        
        <div className="email-panel">
          <EmailList
            emails={emails}
            loading={loading}
            error={error}
            onEmailSelect={setSelectedEmail}
            selectedEmailId={selectedEmail?.id}
          />
          <EmailDetail email={selectedEmail} />
        </div>
      </div>
    </div>
  );
}