import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import OneboxPage from './pages/OneboxPage';
// Import LoginPage, SettingsPage here later

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<OneboxPage />} />
        {/* <Route path="/login" element={<LoginPage />} /> */}
        {/* <Route path="/settings" element={<SettingsPage />} /> */}
      </Routes>
    </BrowserRouter>
  );
}

export default App;