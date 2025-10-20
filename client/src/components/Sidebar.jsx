import React from 'react';

export default function Sidebar({ onFilterChange }) {
  // In a real app, you'd fetch these from your User model
  const accounts = [{ id: 'account1@gmail.com' }, { id: 'account2@outlook.com' }];
  const folders = ['INBOX', 'Sent', 'Spam'];

  return (
    <div className="sidebar">
      <h2>ReachInbox</h2>
      
      <div className="filters">
        <label>Account</label>
        <select onChange={(e) => onFilterChange(f => ({ ...f, accountId: e.target.value }))}>
          <option value="">All Accounts</option>
          {accounts.map(acc => (
            <option key={acc.id} value={acc.id}>{acc.id}</option>
          ))}
        </select>
        
        <label>Folder</label>
        <select onChange={(e) => onFilterChange(f => ({ ...f, folder: e.target.value }))}>
          <option value="">All Folders</option>
          {folders.map(folder => (
            <option key={folder} value={folder}>{folder}</option>
          ))}
        </select>
      </div>
    </div>
  );
}