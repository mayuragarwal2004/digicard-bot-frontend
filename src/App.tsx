import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ChatInterface from './components/ChatInterface';
import DigiCardView from './components/DigiCardView';
import PhoneLogin from './components/PhoneLogin';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<PhoneLogin />} />
          <Route path="/chat/:phoneNumber" element={<ChatInterface />} />
          <Route path="/card/:userId" element={<DigiCardView />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
